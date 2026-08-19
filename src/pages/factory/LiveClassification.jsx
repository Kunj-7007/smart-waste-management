import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import ClassificationCard from "../../components/cards/ClassificationCard";
import { liveDetections } from "../../data/factoryData";
import { Camera, Cpu, RefreshCw, FileText, Wrench, Package } from "lucide-react";
import { useState } from "react";

const LiveClassification = () => {
  const [items, setItems] = useState(liveDetections);
  const [activeCategory, setActiveCategory] = useState("All");

  const sampleItems = [
    { item: "Cardboard Shipping Container", category: "Paper Related", binDestination: "Bin #1 (Paper Waste)" },
    { item: "Paper Milk/Juice Carton", category: "Paper Related", binDestination: "Bin #1 (Paper Waste)" },
    { item: "Aluminum Beverage Can", category: "Metal Related", binDestination: "Bin #2 (Metal Waste)" },
    { item: "Steel Soup Can", category: "Metal Related", binDestination: "Bin #2 (Metal Waste)" },
    { item: "PET Plastic Soda Bottle 1.5L", category: "Plastic Related", binDestination: "Bin #3 (Plastic Waste)" },
    { item: "HDPE Detergent Container", category: "Plastic Related", binDestination: "Bin #3 (Plastic Waste)" },
  ];

  const simulateNewDetection = () => {
    const pick = sampleItems[Math.floor(Math.random() * sampleItems.length)];
    const newItem = {
      id: `DET-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: new Date().toLocaleTimeString(),
      item: pick.item,
      category: pick.category,
      confidence: (96 + Math.random() * 3.8).toFixed(1),
      binDestination: pick.binDestination,
      status: "Sorted",
    };
    setItems([newItem, ...items]);
  };

  const filteredItems = items.filter(
    (i) => activeCategory === "All" || i.category === activeCategory
  );

  return (
    <DashboardLayout>
      <PageHeader
        title="Live AI Sorting Feed (Paper • Metal • Plastic)"
        subtitle="3-Stream Automated Optical Waste Classification Machine"
        actionButton={
          <button
            onClick={simulateNewDetection}
            className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition shadow-sm"
          >
            <RefreshCw size={16} /> Simulate Item Detection
          </button>
        }
      />

      {/* Category Pills Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white">
            <FileText size={20} />
          </div>
          <div>
            <h4 className="text-xs font-bold text-blue-900">Paper Related Stream</h4>
            <p className="text-[11px] text-blue-700">Cardboard, Papers, Cartons → Bin #1</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-amber-100 bg-amber-50/50 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white">
            <Wrench size={20} />
          </div>
          <div>
            <h4 className="text-xs font-bold text-amber-900">Metal Related Stream</h4>
            <p className="text-[11px] text-amber-700">Aluminum, Steel, Cans → Bin #2</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
            <Package size={20} />
          </div>
          <div>
            <h4 className="text-xs font-bold text-emerald-900">Plastic Related Stream</h4>
            <p className="text-[11px] text-emerald-700">PET Bottles, HDPE Jugs → Bin #3</p>
          </div>
        </div>
      </div>

      {/* Simulated Video Feed Placeholder */}
      <div className="relative mb-8 h-80 w-full overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 shadow-md">
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-lg bg-red-600/90 px-3 py-1 text-xs font-bold text-white backdrop-blur">
          <span className="h-2 w-2 animate-ping rounded-full bg-white" />
          LIVE CAMERA FEED (Tri-Category Optical Sorter #1)
        </div>

        <div className="flex h-full flex-col items-center justify-center text-center text-gray-400">
          <Camera size={48} className="text-emerald-500 mb-3 animate-pulse" />
          <p className="text-sm font-bold text-gray-200">AI Optical Classification (Paper / Metal / Plastic)</p>
          <p className="text-xs text-gray-400 mt-1">Conveyor Belt: 120 RPM • Tri-Pneumatic Actuator Ready</p>
        </div>

        <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-xl bg-black/60 px-4 py-2 text-xs font-semibold text-emerald-400 backdrop-blur">
          <Cpu size={16} /> Tri-Classifier Model v3.0 (98.8% Accuracy)
        </div>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-gray-900">Live Detections Queue</h3>

        <div className="flex rounded-xl bg-gray-100 p-1 text-xs font-semibold">
          {["All", "Paper Related", "Metal Related", "Plastic Related"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-lg px-3 py-1.5 transition ${
                activeCategory === cat
                  ? "bg-white text-emerald-700 shadow-sm"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <ClassificationCard key={item.id} item={item} />
        ))}
      </div>
    </DashboardLayout>
  );
};

export default LiveClassification;
