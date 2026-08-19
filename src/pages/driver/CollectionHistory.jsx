import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import DataTable from "../../components/common/DataTable";
import { collectionHistory } from "../../data/driverData";

const CollectionHistory = () => {
  const columns = [
    { header: "Log ID", accessor: "id" },
    { header: "Timestamp", accessor: "date" },
    { header: "Bin ID", accessor: "binId" },
    { header: "Location", accessor: "location" },
    {
      header: "Weight Collected",
      accessor: "weightKg",
      render: (r) => <span className="font-bold text-gray-800">{r.weightKg} kg</span>,
    },
    { header: "Status", accessor: "status", isStatus: true },
  ];

  return (
    <DashboardLayout>
      <PageHeader
        title="Driver Collection History Logs"
        subtitle="Completed pickup verification records and tonnage logs"
      />

      <DataTable columns={columns} data={collectionHistory} searchPlaceholder="Search pickup logs..." />
    </DashboardLayout>
  );
};

export default CollectionHistory;
