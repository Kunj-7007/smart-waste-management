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

// Live detections start empty and populate dynamically from clasiffication2.py
export const liveDetections = [];
