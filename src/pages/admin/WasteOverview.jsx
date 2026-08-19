import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import WasteChart from "../../components/charts/WasteChart";
import ClassificationChart from "../../components/charts/ClassificationChart";
import StatCard from "../../components/common/StatCard";
import { Recycle, PieChart, ShieldCheck } from "lucide-react";

const WasteOverview = () => {
  return (
    <DashboardLayout>
      <PageHeader
        title="Waste Overview & Analytics"
        subtitle="City-wide material breakdown, recycling targets, and diversion rates"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
        <StatCard
          title="Total Diverted from Landfill"
          value="78.2%"
          change="+4.1% vs last month"
          trend="up"
          icon={Recycle}
        />
        <StatCard
          title="Organic Composting"
          value="45.6 Tons"
          change="+8.5% yield"
          trend="up"
          icon={PieChart}
        />
        <StatCard
          title="Plastic Recovery Efficiency"
          value="94.1%"
          change="Optimal"
          trend="up"
          icon={ShieldCheck}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WasteChart />
        </div>
        <div>
          <ClassificationChart />
        </div>
      </div>
    </DashboardLayout>
  );
};

export default WasteOverview;
