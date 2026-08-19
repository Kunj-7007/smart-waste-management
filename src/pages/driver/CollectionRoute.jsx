import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import DataTable from "../../components/common/DataTable";
import { routeStops } from "../../data/driverData";
import { Navigation, MapPin } from "lucide-react";

const CollectionRoute = () => {
  const columns = [
    { header: "Stop #", accessor: "stopOrder" },
    { header: "Bin ID", accessor: "binId" },
    { header: "Location", accessor: "location" },
    { header: "Urgency", accessor: "urgency" },
    { header: "Status", accessor: "status", isStatus: true },
    { header: "Est Arrival", accessor: "estArrival" },
  ];

  return (
    <DashboardLayout>
      <PageHeader
        title="Optimized Collection Route"
        subtitle="AI-calculated shortest path route to minimize fuel & time"
        actionButton={
          <button className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 transition">
            <Navigation size={16} /> Recalculate Route
          </button>
        }
      />

      <div className="relative mb-8 h-64 w-full overflow-hidden rounded-2xl border border-gray-200 bg-emerald-950 p-6 text-white shadow-sm flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
            <MapPin size={18} /> GPS NAVIGATION MAP (LIVE)
          </div>
          <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300">
            Route #04 Active
          </span>
        </div>

        <div className="text-center">
          <p className="text-2xl font-bold text-white">Downtown & Tech Park Zone Loop</p>
          <p className="text-xs text-emerald-200 mt-1">24.6 km Total Distance • 5 Priority Stops Remaining</p>
        </div>

        <div className="flex justify-between text-xs text-emerald-300">
          <span>Speed: 38 km/h</span>
          <span>Traffic: Clear</span>
        </div>
      </div>

      <DataTable columns={columns} data={routeStops} searchPlaceholder="Search route stops..." />
    </DashboardLayout>
  );
};

export default CollectionRoute;
