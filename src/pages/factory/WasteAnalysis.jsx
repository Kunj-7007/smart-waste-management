import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import ClassificationChart from "../../components/charts/ClassificationChart";
import StatCard from "../../components/common/StatCard";
import { FileText, Wrench, Package, ShieldCheck, PieChart, BarChart3 } from "lucide-react";

const WasteAnalysis = () => {
  return (
    <DashboardLayout>
      <PageHeader
        title="Factory Waste Material Analysis"
        subtitle="Tri-stream composition analysis (Paper • Metal • Plastic)"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8">
        <StatCard title="Overall Purity Index" value="98.4%" change="+1.2%" trend="up" icon={ShieldCheck} />
        <StatCard title="Recyclable Yield" value="94.6%" change="+2.8%" trend="up" icon={PieChart} />
        <StatCard title="Sorting Contamination Rate" value="1.6%" change="-0.4%" trend="up" icon={BarChart3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ClassificationChart />

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h3 className="text-base font-bold text-gray-900 mb-4">Tri-Stream Sorting Purity</h3>
          
          <div className="space-y-6 text-xs">
            <div>
              <div className="flex justify-between font-semibold text-gray-800 mb-1.5">
                <span className="flex items-center gap-1.5 text-blue-700">
                  <FileText size={15} /> Paper Related (Cardboard / Paper)
                </span>
                <span className="text-blue-700 font-bold">98.4% Purity</span>
              </div>
              <div className="h-2.5 rounded-full bg-blue-50">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: "98.4%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-semibold text-gray-800 mb-1.5">
                <span className="flex items-center gap-1.5 text-amber-700">
                  <Wrench size={15} /> Metal Related (Aluminum / Steel Cans)
                </span>
                <span className="text-amber-700 font-bold">99.1% Purity</span>
              </div>
              <div className="h-2.5 rounded-full bg-amber-50">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: "99.1%" }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-semibold text-gray-800 mb-1.5">
                <span className="flex items-center gap-1.5 text-emerald-700">
                  <Package size={15} /> Plastic Related (PET / HDPE)
                </span>
                <span className="text-emerald-700 font-bold">97.8% Purity</span>
              </div>
              <div className="h-2.5 rounded-full bg-emerald-50">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: "97.8%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default WasteAnalysis;
