import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import StatCard from "../../components/common/StatCard";
import ClassificationChart from "../../components/charts/ClassificationChart";
import ClassificationCard from "../../components/cards/ClassificationCard";
import SystemStatusCard from "../../components/cards/SystemStatusCard";
import { factoryStats, liveDetections } from "../../data/factoryData";
import { Factory, Cpu, Gauge, Camera, ShieldCheck, Activity } from "lucide-react";

const FactoryDashboard = () => {
  return (
    <DashboardLayout>
      <PageHeader
        title="Factory Worker Control Panel"
        subtitle="IoT-enabled smart waste sorting line & optical AI classification plant"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard
          title="Processed Today"
          value={`${factoryStats.processedTodayKg.toLocaleString()} kg`}
          change="+15% vs yesterday"
          trend="up"
          icon={Factory}
        />
        <StatCard
          title="AI Classification Accuracy"
          value={factoryStats.sortingAccuracy}
          change="Optimal"
          trend="up"
          icon={Cpu}
        />
        <StatCard
          title="Conveyor Belt Speed"
          value={`${factoryStats.conveyorSpeedRpm} RPM`}
          icon={Gauge}
        />
        <StatCard
          title="Purity Index Score"
          value={factoryStats.purityScore}
          change="+0.8%"
          trend="up"
          icon={ShieldCheck}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <ClassificationChart />
        </div>
        <div>
          <SystemStatusCard
            title="Conveyor & Sorter Status"
            value="320 Items/min"
            status={factoryStats.robotArmStatus}
            icon={Activity}
            unit="speed"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Camera size={18} className="text-emerald-600" />
          Recent AI Optical Classifications
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {liveDetections.slice(0, 3).map((item) => (
            <ClassificationCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default FactoryDashboard;