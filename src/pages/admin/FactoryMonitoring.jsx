import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/common/StatCard";
import StatusBadge from "../../components/common/StatusBadge";
import { Factory, Cpu, Zap, Activity } from "lucide-react";

const plants = [
  { id: "PLANT-01", name: "Alpha Sorting Facility", location: "Industrial Zone East", throughput: "14.8 Tons/day", accuracy: "98.4%", status: "Active" },
  { id: "PLANT-02", name: "Beta Recycling Hub", location: "North Logistics Park", throughput: "11.2 Tons/day", accuracy: "97.8%", status: "Active" },
  { id: "PLANT-03", name: "Gamma Processing Plant", location: "South Industrial Estate", throughput: "9.5 Tons/day", accuracy: "96.5%", status: "Maintenance" },
];

const FactoryMonitoring = () => {
  return (
    <DashboardLayout>
      <PageHeader
        title="Factory & Plant Monitoring"
        subtitle="Operational telemetry and throughput metrics across processing plants"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
        <StatCard title="Active Plants" value="2 / 3 Online" icon={Factory} />
        <StatCard title="Avg AI Accuracy" value="98.1%" change="+0.4%" trend="up" icon={Cpu} />
        <StatCard title="Total Hourly Speed" value="320 Items/min" icon={Zap} />
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Activity size={18} className="text-emerald-600" />
          Processing Plant Telemetry
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plants.map((p) => (
            <div key={p.id} className="rounded-xl border border-gray-100 bg-gray-50/50 p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-emerald-600">{p.id}</span>
                <StatusBadge status={p.status} />
              </div>
              <h4 className="text-sm font-bold text-gray-900">{p.name}</h4>
              <p className="text-xs text-gray-400 mt-1">{p.location}</p>

              <div className="mt-4 space-y-2 border-t border-gray-200/60 pt-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500">Throughput</span>
                  <span className="font-bold text-gray-800">{p.throughput}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Sorting Accuracy</span>
                  <span className="font-bold text-emerald-600">{p.accuracy}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FactoryMonitoring;
