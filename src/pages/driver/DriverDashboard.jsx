import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/common/StatCard";
import CollectionChart from "../../components/charts/CollectionChart";
import BinCard from "../../components/cards/BinCard";
import { driverStats } from "../../data/driverData";
import { binsData } from "../../data/binData";
import { Truck, Navigation, CheckCircle2, AlertTriangle, Cpu, Inbox } from "lucide-react";
import { useState, useEffect } from "react";
import { fetchSystemStatus } from "../../services/wasteService";

const DriverDashboard = () => {
  const [bins, setBins] = useState(binsData);
  const [liveTelemetry, setLiveTelemetry] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const pollTelemetry = async () => {
      const status = await fetchSystemStatus();
      if (!isMounted || !status) return;
      setLiveTelemetry(status);

      let fillVal = 0;
      if (status.current_fill_percent) {
        const num = parseInt(status.current_fill_percent.replace("%", "").trim());
        if (!isNaN(num)) fillVal = num;
      }

      const distText = status.current_distance && status.current_distance !== "N/A"
        ? `Dist: ${status.current_distance}`
        : "Sensor Standby";

      const currentMat = status.current_material;

      setBins((prev) =>
        prev.map((b) => {
          let bFill = b.fillLevel;
          let bStatus = b.status;

          if (currentMat === b.type || status.bin_status === "FULL" || status.bin_status === "GOING_FULL") {
            bFill = fillVal;
            bStatus = fillVal >= 90 ? "Full" : fillVal >= 70 ? "Warning" : "Normal";
          }

          return {
            ...b,
            fillLevel: bFill,
            status: bStatus,
            location: `${b.name} (${distText})`,
          };
        })
      );
    };

    pollTelemetry();
    const interval = setInterval(pollTelemetry, 1200);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const priorityBins = bins.filter((b) => b.fillLevel >= 70);

  const handleCollect = (id) => {
    setBins((prev) =>
      prev.map((b) => (b.id === id ? { ...b, fillLevel: 0, status: "Normal" } : b))
    );
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Driver Dispatch & Route Portal"
        subtitle={`Welcome back, ${driverStats.driverName} • ${driverStats.assignedVehicle}`}
      />

      {/* Hardware Telemetry Alert Banner */}
      {liveTelemetry && (
        <div className="mb-6 flex items-center justify-between rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white font-bold">
              <Cpu size={20} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-emerald-950">Live ESP32 Bin Telemetry Active</h4>
              <p className="text-[11px] text-emerald-700">
                Active Classification: <strong>{liveTelemetry.current_material || "NONE"}</strong> • Ultrasonic Dist: <strong>{liveTelemetry.current_distance || "N/A"}</strong> • Fill: <strong>{liveTelemetry.current_fill_percent || "0%"}</strong>
              </p>
            </div>
          </div>
          <span className={`rounded-xl px-3 py-1 text-xs font-bold ${liveTelemetry.bin_status === "FULL" ? "bg-rose-600 text-white" : liveTelemetry.bin_status === "GOING_FULL" ? "bg-amber-500 text-white" : "bg-emerald-600 text-white"}`}>
            Status: {liveTelemetry.bin_status || "NORMAL"}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
        <StatCard
          title="Assigned Route Distance"
          value={driverStats.routeDistanceKm}
          change={driverStats.estTimeRemaining}
          trend="up"
          icon={Navigation}
        />
        <StatCard
          title="Truck Capacity Load"
          value={`${driverStats.truckCapacityLoad}%`}
          change="Capacity available"
          trend="up"
          icon={Truck}
        />
        <StatCard
          title="Completed Pickups"
          value={`${driverStats.completedPickups} / ${driverStats.completedPickups + driverStats.pendingPickups}`}
          change="On Schedule"
          trend="up"
          icon={CheckCircle2}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <CollectionChart />
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-2">Truck Dispatch Status</h3>
            <p className="text-xs text-gray-400 mb-4">Route #04 - Hardware Bin Monitoring</p>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Vehicle ID</span>
                <span className="font-bold text-gray-800">TRK-04-EV</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Driver</span>
                <span className="font-bold text-gray-800">{driverStats.driverName}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Active Waste Stream</span>
                <span className={`font-bold ${liveTelemetry?.bin_status === 'FULL' ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {liveTelemetry?.current_material || "NONE"} ({liveTelemetry?.current_fill_percent || "0%"})
                </span>
              </div>
            </div>
          </div>

          <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 transition">
            <Navigation size={16} /> Start GPS Navigation
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
          <AlertTriangle size={18} className="text-rose-500" />
          Urgent Pickup Queue ({priorityBins.length} Priority Bins)
        </h3>

        {priorityBins.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {priorityBins.map((bin) => (
              <BinCard key={bin.id} bin={bin} onCollect={handleCollect} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-200 p-8 text-center text-gray-400 flex flex-col items-center">
            <Inbox size={32} className="text-gray-300 mb-2" />
            <p className="text-xs font-bold text-gray-600">No Hardware Bins Require Urgent Pickup</p>
            <p className="text-[11px] text-gray-400">All 3 waste streams (Paper, Metal, Plastic) are operating at safe fill levels (&lt;70%).</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default DriverDashboard;