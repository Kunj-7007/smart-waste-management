import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import DataTable from "../../components/common/DataTable";
import RouteMap from "../../components/common/RouteMap";
import { routeStops } from "../../data/driverData";
import { Navigation } from "lucide-react";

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

      <RouteMap stops={routeStops} />

      <DataTable columns={columns} data={routeStops} searchPlaceholder="Search route stops..." />
    </DashboardLayout>
  );
};

export default CollectionRoute;
