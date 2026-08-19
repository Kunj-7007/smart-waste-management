export const factoryStats = {
  processedTodayKg: 14850,
  sortingAccuracy: "98.8%",
  conveyorSpeedRpm: 120,
  activeCameraStreams: 3,
  robotArmStatus: "Optimal",
  purityScore: "97.4%",
};

export const materialDistribution = [
  { name: "Paper Related (Paper/Cardboard)", value: 45, color: "#3b82f6" },
  { name: "Plastic Related (PET/HDPE)", value: 35, color: "#10b981" },
  { name: "Metal Related (Alu/Steel)", value: 20, color: "#f59e0b" },
];

export const liveDetections = [
  {
    id: "DET-901",
    timestamp: "14:32:01",
    item: "Cardboard Packaging Box",
    category: "Paper Related",
    confidence: 99.4,
    binDestination: "Bin #1 (Paper Waste)",
    status: "Sorted",
  },
  {
    id: "DET-902",
    timestamp: "14:32:04",
    item: "Aluminum Soda Can",
    category: "Metal Related",
    confidence: 98.7,
    binDestination: "Bin #2 (Metal Waste)",
    status: "Sorted",
  },
  {
    id: "DET-903",
    timestamp: "14:32:08",
    item: "PET Plastic Water Bottle 500ml",
    category: "Plastic Related",
    confidence: 99.1,
    binDestination: "Bin #3 (Plastic Waste)",
    status: "Sorted",
  },
  {
    id: "DET-904",
    timestamp: "14:32:12",
    item: "Office Paper Sheets / Documents",
    category: "Paper Related",
    confidence: 97.9,
    binDestination: "Bin #1 (Paper Waste)",
    status: "Sorted",
  },
  {
    id: "DET-905",
    timestamp: "14:32:16",
    item: "HDPE Milk Jug 1L",
    category: "Plastic Related",
    confidence: 99.5,
    binDestination: "Bin #3 (Plastic Waste)",
    status: "Sorted",
  },
  {
    id: "DET-906",
    timestamp: "14:32:20",
    item: "Steel Food Can",
    category: "Metal Related",
    confidence: 98.2,
    binDestination: "Bin #2 (Metal Waste)",
    status: "Sorted",
  },
];
