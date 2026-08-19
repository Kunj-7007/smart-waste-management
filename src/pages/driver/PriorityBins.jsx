import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import BinCard from "../../components/cards/BinCard";
import { binsData } from "../../data/binData";
import { useState } from "react";

const PriorityBins = () => {
  const [bins, setBins] = useState(binsData);
  const priorityBins = bins.filter((b) => b.fillLevel >= 80);

  const handleCollect = (id) => {
    setBins((prev) =>
      prev.map((b) => (b.id === id ? { ...b, fillLevel: 0, status: "Normal" } : b))
    );
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Priority Bins Queue"
        subtitle="Critical bins exceeding 80% fill capacity requiring immediate pickup"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {priorityBins.map((bin) => (
          <BinCard key={bin.id} bin={bin} onCollect={handleCollect} />
        ))}
      </div>
    </DashboardLayout>
  );
};

export default PriorityBins;
