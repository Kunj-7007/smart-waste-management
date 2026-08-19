import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import CollectionChart from "../../components/charts/CollectionChart";
import StatCard from "../../components/common/StatCard";
import { Truck, Navigation, CheckCircle2, Zap } from "lucide-react";

const Analytics = () => {
  return (
    <DashboardLayout>
      <PageHeader
        title="Driver Route & Performance Analytics"
        subtitle="Fuel savings, collection efficiency scores, and pickup performance"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4 mb-8">
        <StatCard title="Fuel / EV Energy Saved" value="34.2 kWh" change="+18%" trend="up" icon={Zap} />
        <StatCard title="On-Time Pickups" value="98.2%" change="Optimal" trend="up" icon={CheckCircle2} />
        <StatCard title="Weekly Distance" value="142 km" icon={Navigation} />
        <StatCard title="Total Pickups" value="84 Bins" icon={Truck} />
      </div>

      <CollectionChart />
    </DashboardLayout>
  );
};

export default Analytics;
