import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import DataTable from "../../components/common/DataTable";
import StatCard from "../../components/common/StatCard";
import { Truck, Navigation, CheckCircle, Clock } from "lucide-react";
import { routeStops } from "../../data/driverData";

const CollectionManagement = () => {
  const columns = [
    { header: "Stop #", accessor: "stopOrder" },
    { header: "Bin ID", accessor: "binId" },
    { header: "Location", accessor: "location" },
    {
      header: "Fill Level",
      accessor: "fillLevel",
      render: (r) => (
        <span className={r.fillLevel >= 85 ? "font-bold text-rose-600" : "font-semibold text-amber-600"}>
          {r.fillLevel}%
        </span>
      ),
    },
    { header: "Urgency", accessor: "urgency" },
    { header: "Status", accessor: "status", isStatus: true },
    { header: "Est Arrival", accessor: "estArrival" },
  ];

  return (
    <DashboardLayout>
      <PageHeader
        title="Fleet & Collection Management"
        subtitle="Manage route optimization, driver assignments, and active pickups"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-4 mb-8">
        <StatCard title="Active Routes" value="4 Active" icon={Navigation} />
        <StatCard title="Assigned Trucks" value="12 Units" icon={Truck} />
        <StatCard title="Completed Today" value="38 Bins" icon={CheckCircle} />
        <StatCard title="Avg Response Time" value="24 Mins" icon={Clock} />
      </div>

      <DataTable columns={columns} data={routeStops} searchPlaceholder="Search route stops..." />
    </DashboardLayout>
  );
};

export default CollectionManagement;
