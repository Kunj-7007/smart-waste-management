import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import BinCard from "../../components/cards/BinCard";
import { binsData } from "../../data/binData";
import { useState } from "react";

const DriverBinMonitoring = () => {
  const [bins, setBins] = useState(binsData);

  const handleCollect = (id) => {
    setBins((prev) =>
      prev.map((b) => (b.id === id ? { ...b, fillLevel: 0, status: "Normal" } : b))
    );
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Driver Bin Map & Status"
        subtitle="Monitor IoT bin fill levels along collection routes"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {bins.map((bin) => (
          <BinCard key={bin.id} bin={bin} onCollect={handleCollect} />
        ))}
      </div>
    </DashboardLayout>
  );
};

export default DriverBinMonitoring;
