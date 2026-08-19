import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import BinCard from "../../components/cards/BinCard";
import { binsData } from "../../data/binData";
import { useState } from "react";

const BinMonitoring = () => {
  const [bins, setBins] = useState(binsData);
  const [filter, setFilter] = useState("All");

  const filteredBins = bins.filter((b) => {
    if (filter === "Full") return b.fillLevel >= 85;
    if (filter === "Warning") return b.fillLevel >= 60 && b.fillLevel < 85;
    if (filter === "Normal") return b.fillLevel < 60;
    return true;
  });

  const handleCollect = (binId) => {
    setBins((prev) =>
      prev.map((b) =>
        b.id === binId ? { ...b, fillLevel: 0, status: "Normal" } : b
      )
    );
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Smart Bin Monitoring"
        subtitle="Real-time IoT fill level telemetry across city zones"
        actionButton={
          <div className="flex rounded-xl bg-gray-100 p-1 text-xs font-semibold">
            {["All", "Full", "Warning", "Normal"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-lg px-3 py-1.5 transition ${
                  filter === f ? "bg-white text-emerald-600 shadow-sm" : "text-gray-500 hover:text-gray-800"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredBins.map((bin) => (
          <BinCard key={bin.id} bin={bin} onCollect={handleCollect} />
        ))}
      </div>
    </DashboardLayout>
  );
};

export default BinMonitoring;
