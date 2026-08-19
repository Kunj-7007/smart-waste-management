import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/common/StatCard";
import CollectionChart from "../../components/charts/CollectionChart";
import BinCard from "../../components/cards/BinCard";
import { driverStats } from "../../data/driverData";
import { binsData } from "../../data/binData";
import { Truck, Navigation, CheckCircle2, Battery, AlertTriangle } from "lucide-react";
import { useState } from "react";

const DriverDashboard = () => {
  const [bins, setBins] = useState(binsData);
  const priorityBins = bins.filter((b) => b.fillLevel >= 85);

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

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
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
        <StatCard
          title="Truck Battery Status"
          value={`${driverStats.fuelBatteryLevel}%`}
          icon={Battery}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <CollectionChart />
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-2">Truck Dispatch Status</h3>
            <p className="text-xs text-gray-400 mb-4">Route #04 - Downtown & Tech Park Loop</p>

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
                <span className="text-gray-500">Next Priority Bin</span>
                <span className="font-bold text-rose-600">BIN-107 (95% Full)</span>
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {priorityBins.map((bin) => (
            <BinCard key={bin.id} bin={bin} onCollect={handleCollect} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DriverDashboard;