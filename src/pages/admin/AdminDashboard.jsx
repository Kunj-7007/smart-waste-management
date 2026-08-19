import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/common/StatCard";
import WasteChart from "../../components/charts/WasteChart";
import ClassificationChart from "../../components/charts/ClassificationChart";
import StatusBadge from "../../components/common/StatusBadge";
import { adminStats, recentActivities } from "../../data/adminData";
import { binsData } from "../../data/binData";
import { Recycle, Trash2, Truck, Factory, Activity } from "lucide-react";

const AdminDashboard = () => {
  const fullBins = binsData.filter((b) => b.fillLevel >= 85);

  return (
    <DashboardLayout>
      <PageHeader
        title="Admin Central Dashboard"
        subtitle="City-wide smart waste management & IoT operations hub"
      />

      {/* Stats Overview */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard
          title="Total Waste Collected"
          value={adminStats.totalWasteCollected}
          change="+12.4% this mo"
          trend="up"
          icon={Recycle}
        />
        <StatCard
          title="Recycling Rate"
          value={adminStats.recyclingRate}
          change="+3.2% vs target"
          trend="up"
          icon={Factory}
        />
        <StatCard
          title="Critical Smart Bins"
          value={`${fullBins.length} Bins`}
          change="Requires pickup"
          trend="down"
          icon={Trash2}
        />
        <StatCard
          title="Active Collection Fleet"
          value={`${adminStats.activeDrivers} Trucks`}
          change="Optimal routes active"
          trend="up"
          icon={Truck}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <WasteChart />
        </div>
        <div>
          <ClassificationChart />
        </div>
      </div>

      {/* Bottom Row: Recent Activity & Critical Bins */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activity Feed */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Activity size={18} className="text-emerald-600" />
            Live System Activity
          </h3>

          <div className="space-y-4">
            {recentActivities.map((act) => (
              <div
                key={act.id}
                className="flex items-center justify-between border-b border-gray-50 pb-3.5 last:border-0 last:pb-0"
              >
                <div>
                  <p className="text-xs font-semibold text-gray-800">
                    {act.action}
                  </p>
                  <span className="text-[11px] text-gray-400">{act.user}</span>
                </div>
                <span className="text-[11px] font-medium text-gray-400">
                  {act.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Bins Table Preview */}
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-gray-900">
              Bins Requiring Urgent Pickup
            </h3>
            <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full">
              {fullBins.length} Priority
            </span>
          </div>

          <div className="space-y-3">
            {fullBins.map((bin) => (
              <div
                key={bin.id}
                className="flex items-center justify-between rounded-xl border border-gray-100 bg-gray-50/50 p-3 text-xs"
              >
                <div>
                  <p className="font-bold text-gray-800">{bin.id} - {bin.location}</p>
                  <p className="text-gray-400">{bin.category}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-rose-600">{bin.fillLevel}% Full</span>
                  <StatusBadge status={bin.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;