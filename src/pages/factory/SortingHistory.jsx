import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import DataTable from "../../components/common/DataTable";
import { liveDetections } from "../../data/factoryData";

const SortingHistory = () => {
  const columns = [
    { header: "Detection ID", accessor: "id" },
    { header: "Timestamp", accessor: "timestamp" },
    { header: "Item Description", accessor: "item" },
    {
      header: "AI Confidence",
      accessor: "confidence",
      render: (r) => <span className="font-bold text-emerald-600">{r.confidence}%</span>,
    },
    { header: "Bin Destination", accessor: "binDestination" },
    { header: "Status", accessor: "status", isStatus: true },
  ];

  return (
    <DashboardLayout>
      <PageHeader
        title="Sorting History Logs"
        subtitle="Historical records of automated AI sorting and optical detections"
      />

      <DataTable columns={columns} data={liveDetections} searchPlaceholder="Search detection history..." />
    </DashboardLayout>
  );
};

export default SortingHistory;
