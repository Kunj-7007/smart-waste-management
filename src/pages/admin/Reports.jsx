import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import { Download, FileText, Calendar, Filter } from "lucide-react";

const Reports = () => {
  const reportsList = [
    { title: "Monthly Waste Diversion Summary", date: "August 2026", size: "2.4 MB", type: "PDF Report" },
    { title: "IoT Smart Bin Performance Log", date: "Q2 2026", size: "4.1 MB", type: "CSV Export" },
    { title: "AI Optical Sorting Accuracy Audit", date: "July 2026", size: "1.8 MB", type: "PDF Report" },
    { title: "Driver Fleet Route Efficiency Analysis", date: "August 2026", size: "3.2 MB", type: "Excel Data" },
  ];

  return (
    <DashboardLayout>
      <PageHeader
        title="Reports & Export Center"
        subtitle="Generate comprehensive environmental compliance and operational reports"
        actionButton={
          <button className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 shadow-sm transition">
            <Download size={16} /> Generate Custom Report
          </button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reportsList.map((r, i) => (
          <div key={i} className="flex items-center justify-between rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <FileText size={22} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">{r.title}</h4>
                <p className="text-xs text-gray-400 mt-1">{r.date} • {r.size} • {r.type}</p>
              </div>
            </div>

            <button className="flex items-center gap-1.5 rounded-xl border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 transition">
              <Download size={15} /> Download
            </button>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Reports;
