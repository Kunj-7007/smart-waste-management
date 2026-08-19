import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import SystemStatusCard from "../../components/cards/SystemStatusCard";
import { Gauge, Cpu, Activity, Zap, RefreshCw } from "lucide-react";

const SystemStatus = () => {
  return (
    <DashboardLayout>
      <PageHeader
        title="Factory System & Equipment Health"
        subtitle="Live hardware telemetry, pneumatic sorter pressure, and camera FPS"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SystemStatusCard title="Conveyor Speed" value="120" unit="RPM" status="Optimal" icon={Gauge} />
        <SystemStatusCard title="Optical Camera FPS" value="60" unit="FPS" status="Optimal" icon={Activity} />
        <SystemStatusCard title="Robotic Arm Speed" value="320" unit="Items/min" status="Optimal" icon={Zap} />
        <SystemStatusCard title="Pneumatic Jet Pressure" value="6.2" unit="Bar" status="Optimal" icon={RefreshCw} />
      </div>
    </DashboardLayout>
  );
};

export default SystemStatus;
