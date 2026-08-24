import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import ClassificationCard from "../../components/cards/ClassificationCard";
import { Camera, Cpu, FileText, Wrench, Package, Play, Square, AlertCircle, CheckCircle2, Inbox } from "lucide-react";
import { useState, useEffect } from "react";
import { fetchSystemStatus, startSystem, stopSystem, fetchRecentDetections, getVideoFeedUrl } from "../../services/wasteService";

const LiveClassification = () => {
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [statusData, setStatusData] = useState(null);
  const [streamError, setStreamError] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  // Poll system status and live detections from classification2.py backend
  useEffect(() => {
    let isMounted = true;
    const updateBackendState = async () => {
      const status = await fetchSystemStatus();
      if (!isMounted) return;
      if (status) {
        setStatusData(status);
        setStreamError(false);
      } else {
        setStreamError(true);
      }

      const backendDetections = await fetchRecentDetections();
      if (!isMounted) return;
      if (backendDetections && backendDetections.length > 0) {
        setItems(backendDetections);
      }
    };

    updateBackendState();
    const interval = setInterval(updateBackendState, 1200);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const handleStart = async () => {
    setActionLoading(true);
    await startSystem();
    const newStatus = await fetchSystemStatus();
    if (newStatus) setStatusData(newStatus);
    setActionLoading(false);
  };

  const handleStop = async () => {
    setActionLoading(true);
    await stopSystem();
    const newStatus = await fetchSystemStatus();
    if (newStatus) setStatusData(newStatus);
    setActionLoading(false);
  };

  const filteredItems = items.filter(
    (i) => activeCategory === "All" || i.category === activeCategory
  );

  const isRunning = statusData?.running;

  return (
    <DashboardLayout>
      <PageHeader
        title="Live AI Sorting Feed (Paper • Metal • Plastic)"
        subtitle="Hardware-Integrated Tri-Category Waste Classification Machine (classification2.py)"
        actionButton={
          <div className="flex items-center gap-2">
            {isRunning ? (
              <button
                onClick={handleStop}
                disabled={actionLoading}
                className="flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-rose-700 transition shadow-sm disabled:opacity-50"
              >
                <Square size={14} fill="white" /> STOP SYSTEM
              </button>
            ) : (
              <button
                onClick={handleStart}
                disabled={actionLoading}
                className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition shadow-sm disabled:opacity-50"
              >
                <Play size={14} fill="white" /> START SYSTEM
              </button>
            )}
          </div>
        }
      />

      {/* System Status Banner */}
      <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl font-bold ${isRunning ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
            {isRunning ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
          </div>
          <div>
            <p className="text-[11px] text-gray-400 uppercase font-semibold">Sorter Status</p>
            <p className={`text-sm font-black ${isRunning ? "text-emerald-600" : "text-rose-600"}`}>
              {isRunning ? "RUNNING" : "STOPPED"}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700 font-bold">
            <Cpu size={20} />
          </div>
          <div>
            <p className="text-[11px] text-gray-400 uppercase font-semibold">Active Detection</p>
            <p className="text-sm font-black text-gray-800">
              {statusData?.current_material || "NONE"}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700 font-bold">
            %
          </div>
          <div>
            <p className="text-[11px] text-gray-400 uppercase font-semibold">Confidence</p>
            <p className="text-sm font-black text-gray-800">
              {statusData?.current_confidence ? `${statusData.current_confidence}%` : "0%"}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700 font-bold">
            ESP
          </div>
          <div>
            <p className="text-[11px] text-gray-400 uppercase font-semibold">Hardware Link</p>
            <p className={`text-xs font-bold ${statusData?.esp32_connected ? "text-emerald-600" : "text-amber-600"}`}>
              {statusData?.esp32_connected ? "ESP32 Connected" : "Simulation Mode"}
            </p>
          </div>
        </div>
      </div>

      {/* Category Stream Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white">
            <FileText size={20} />
          </div>
          <div>
            <h4 className="text-xs font-bold text-blue-900">Paper Related Stream</h4>
            <p className="text-[11px] text-blue-700">Cardboard, Papers, Cartons → Bin #1</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-amber-100 bg-amber-50/50 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white">
            <Wrench size={20} />
          </div>
          <div>
            <h4 className="text-xs font-bold text-amber-900">Metal Related Stream</h4>
            <p className="text-[11px] text-amber-700">Aluminum, Steel, Cans → Bin #2</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
            <Package size={20} />
          </div>
          <div>
            <h4 className="text-xs font-bold text-emerald-900">Plastic Related Stream</h4>
            <p className="text-[11px] text-emerald-700">PET Bottles, HDPE Jugs → Bin #3</p>
          </div>
        </div>
      </div>

      {/* Live Video Feed / Stream */}
      <div className="relative mb-8 h-96 w-full overflow-hidden rounded-2xl border border-gray-800 bg-gray-950 shadow-lg flex items-center justify-center">
        <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-lg bg-red-600/90 px-3 py-1 text-xs font-bold text-white backdrop-blur">
          <span className="h-2 w-2 animate-ping rounded-full bg-white" />
          LIVE CAMERA STREAM (classification2.py)
        </div>

        {!streamError ? (
          <img
            src={getVideoFeedUrl()}
            alt="Live Sorting Stream"
            className="h-full w-full object-contain"
            onError={() => setStreamError(true)}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center text-center text-gray-400 p-6">
            <Camera size={48} className="text-emerald-500 mb-3 animate-pulse" />
            <p className="text-sm font-bold text-gray-200">AI Optical Sorter Stream Standby</p>
            <p className="text-xs text-gray-400 max-w-md mt-2">
              Start <code className="text-emerald-400 bg-gray-900 px-1.5 py-0.5 rounded">python clasiffication2.py</code> in terminal to stream live webcam and PyTorch CLIP sorting.
            </p>
          </div>
        )}

        <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-xl bg-black/70 px-4 py-2 text-xs font-semibold text-emerald-400 backdrop-blur border border-gray-800">
          <Cpu size={16} /> Tri-Classifier Model (OpenCLIP ViT-B-16)
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-gray-900">Live Detections Queue ({filteredItems.length})</h3>

        <div className="flex rounded-xl bg-gray-100 p-1 text-xs font-semibold">
          {["All", "Paper Related", "Metal Related", "Plastic Related"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-lg px-3 py-1.5 transition ${
                activeCategory === cat
                  ? "bg-white text-emerald-700 shadow-sm"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Queue items or empty state */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <ClassificationCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center text-gray-400 shadow-sm flex flex-col items-center justify-center">
          <Inbox size={48} className="text-gray-300 mb-3" />
          <h4 className="text-sm font-bold text-gray-700">No Live Items Detected Yet</h4>
          <p className="text-xs text-gray-400 mt-1 max-w-sm">
            Click <strong>START SYSTEM</strong> above and place an object (Paper, Metal, or Plastic) under the camera.
          </p>
        </div>
      )}
    </DashboardLayout>
  );
};

export default LiveClassification;
