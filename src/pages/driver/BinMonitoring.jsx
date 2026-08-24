import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import BinCard from "../../components/cards/BinCard";
import { binsData } from "../../data/binData";
import { useState, useEffect } from "react";
import { fetchSystemStatus } from "../../services/wasteService";

const DriverBinMonitoring = () => {
  const [bins, setBins] = useState(binsData);

  useEffect(() => {
    let isMounted = true;
    const pollTelemetry = async () => {
      const status = await fetchSystemStatus();
      if (!isMounted || !status) return;

      let fillVal = 0;
      if (status.current_fill_percent) {
        const num = parseInt(status.current_fill_percent.replace("%", "").trim());
        if (!isNaN(num)) fillVal = num;
      }

      const distText = status.current_distance && status.current_distance !== "N/A"
        ? `Dist: ${status.current_distance}`
        : "Sensor Standby";

      const currentMat = status.current_material;

      setBins((prev) =>
        prev.map((b) => {
          let bFill = b.fillLevel;
          let bStatus = b.status;

          // If current material being sorted matches this bin type, update live fill level
          if (currentMat === b.type || status.bin_status === "FULL" || status.bin_status === "GOING_FULL") {
            bFill = fillVal;
            bStatus = fillVal >= 90 ? "Full" : fillVal >= 70 ? "Warning" : "Normal";
          }

          return {
            ...b,
            fillLevel: bFill,
            status: bStatus,
            location: `${b.name} (${distText})`,
          };
        })
      );
    };

    pollTelemetry();
    const interval = setInterval(pollTelemetry, 1200);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const handleCollect = (id) => {
    setBins((prev) =>
      prev.map((b) => (b.id === id ? { ...b, fillLevel: 0, status: "Normal" } : b))
    );
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Driver Bin Map & Status"
        subtitle="Monitor 3-Stream Optical Sorting Bins (Paper • Metal • Plastic) with Real-Time ESP32 Fill Levels"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bins.map((bin) => (
          <BinCard key={bin.id} bin={bin} onCollect={handleCollect} />
        ))}
      </div>
    </DashboardLayout>
  );
};

export default DriverBinMonitoring;
