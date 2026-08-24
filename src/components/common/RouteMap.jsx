import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { ZoomIn, ZoomOut, RotateCcw, MapPin, Truck, Layers } from "lucide-react";

// Fix Leaflet marker icon asset URLs in Vite/React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Custom stop marker div icon
const createCustomIcon = (status, orderNumber) => {
  const isCompleted = status === "Completed";
  const bg = isCompleted ? "#10b981" : status === "Pending" ? "#f43f5e" : "#3b82f6";

  return L.divIcon({
    className: "custom-map-marker",
    html: `
      <div style="
        background-color: ${bg};
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 13px;
        border: 3px solid white;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
      ">
        ${orderNumber}
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  });
};

// Custom live truck marker div icon
const createTruckIcon = () => {
  return L.divIcon({
    className: "truck-marker",
    html: `
      <div style="
        background-color: #059669;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        border: 3px solid white;
        box-shadow: 0 4px 12px rgba(16,185,129,0.5);
      ">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14v10Z"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

// Map controller to set zoom and center state programmatically
const MapController = ({ center, zoom }) => {
  const map = useMap();

  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);

  return null;
};

const RouteMap = ({ stops }) => {
  const mapStops = stops || [
    { stopOrder: 1, binId: "BIN-107", location: "Downtown Shopping Street", fillLevel: 95, urgency: "High", status: "Pending", estArrival: "14:45", lat: 12.9730, lng: 77.5980 },
    { stopOrder: 2, binId: "BIN-101", location: "Central Market - Zone A", fillLevel: 92, urgency: "High", status: "Pending", estArrival: "15:05", lat: 12.9716, lng: 77.5946 },
    { stopOrder: 3, binId: "BIN-104", location: "Industrial Estate Depot", fillLevel: 89, urgency: "Medium", status: "Pending", estArrival: "15:30", lat: 12.9600, lng: 77.5800 },
    { stopOrder: 4, binId: "BIN-102", location: "Tech Park Gateway - Zone B", fillLevel: 84, urgency: "Medium", status: "Completed", estArrival: "13:10", lat: 12.9750, lng: 77.6010 },
    { stopOrder: 5, binId: "BIN-105", location: "City Hospital Back Entrance", fillLevel: 30, urgency: "Low", status: "Completed", estArrival: "12:30", lat: 12.9680, lng: 77.6100 },
  ];

  const defaultCenter = [12.9720, 77.5950];
  const [center, setCenter] = useState(defaultCenter);
  const [zoom, setZoom] = useState(13);
  const [isSatellite, setIsSatellite] = useState(false);

  const polylineCoords = mapStops.map((s) => [s.lat, s.lng]);

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 1, 18));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 1, 3));
  const handleReset = () => {
    setCenter(defaultCenter);
    setZoom(13);
  };

  const tileUrl = isSatellite
    ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
    : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

  return (
    <div className="relative mb-8 h-[420px] w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-900 shadow-md">
      {/* MAP CONTROLS & HEADER */}
      <div className="absolute left-4 top-4 z-[400] flex flex-wrap items-center gap-2 rounded-xl bg-white/90 p-2 shadow-lg backdrop-blur-md border border-gray-100">
        <div className="flex items-center gap-2 px-2 text-xs font-bold text-gray-800">
          <MapPin size={16} className="text-emerald-600" />
          <span>Interactive Route Map</span>
        </div>

        <span className="h-4 w-px bg-gray-200" />

        {/* Zoom In Button */}
        <button
          onClick={handleZoomIn}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition font-bold"
          title="Zoom In"
        >
          <ZoomIn size={16} />
        </button>

        {/* Zoom Out Button */}
        <button
          onClick={handleZoomOut}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition font-bold"
          title="Zoom Out"
        >
          <ZoomOut size={16} />
        </button>

        {/* Reset View Button */}
        <button
          onClick={handleReset}
          className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-100 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition"
          title="Reset View"
        >
          <RotateCcw size={15} />
        </button>

        {/* Map Layer Switcher */}
        <button
          onClick={() => setIsSatellite(!isSatellite)}
          className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
            isSatellite ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          <Layers size={14} />
          {isSatellite ? "Satellite" : "Street"}
        </button>
      </div>

      {/* LIVE OVERLAY DISPLAY */}
      <div className="absolute right-4 top-4 z-[400] hidden sm:flex items-center gap-3 rounded-xl bg-emerald-950/90 px-4 py-2 text-xs text-white shadow-lg backdrop-blur-md border border-emerald-800/50">
        <div className="flex items-center gap-2 font-semibold">
          <Truck size={16} className="text-emerald-400" />
          <span>Truck #04 Active</span>
        </div>
        <span className="h-3 w-px bg-emerald-700" />
        <span className="text-emerald-200 font-medium">Speed: 38 km/h</span>
      </div>

      {/* LEAFLET CONTAINER */}
      <MapContainer
        center={defaultCenter}
        zoom={zoom}
        zoomControl={true}
        scrollWheelZoom={true}
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url={tileUrl}
        />
        <MapController center={center} zoom={zoom} />

        {/* ROUTE CONNECTING LINE */}
        <Polyline
          positions={polylineCoords}
          pathOptions={{ color: "#10b981", weight: 5, opacity: 0.8, dashArray: "8, 8" }}
        />

        {/* LIVE TRUCK POSITION */}
        <Marker position={[12.9735, 77.5960]} icon={createTruckIcon()}>
          <Popup>
            <div className="p-1">
              <p className="font-bold text-gray-900 text-xs">TRK-04-EV (Live Truck)</p>
              <p className="text-[11px] text-emerald-600 font-semibold">En route to BIN-107</p>
            </div>
          </Popup>
        </Marker>

        {/* BINS / STOP MARKERS */}
        {mapStops.map((stop) => (
          <Marker
            key={stop.binId}
            position={[stop.lat, stop.lng]}
            icon={createCustomIcon(stop.status, stop.stopOrder)}
          >
            <Popup>
              <div className="p-1 space-y-1 text-xs">
                <div className="flex items-center justify-between gap-2 border-b pb-1">
                  <span className="font-bold text-gray-900">Stop #{stop.stopOrder}: {stop.binId}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    stop.status === "Completed" ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                  }`}>
                    {stop.status}
                  </span>
                </div>
                <p className="text-gray-600 font-medium">{stop.location}</p>
                <p className="text-gray-500 text-[11px]">Fill Level: <strong className="text-gray-800">{stop.fillLevel}%</strong></p>
                <p className="text-gray-500 text-[11px]">Est. Arrival: <strong className="text-emerald-700">{stop.estArrival}</strong></p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default RouteMap;
