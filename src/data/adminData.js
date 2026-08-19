export const adminStats = {
  totalWasteCollected: "142.8 Tons",
  recyclingRate: "68.4%",
  activeBins: 48,
  fullBinsCount: 7,
  activeDrivers: 12,
  factoriesOnline: 3,
  systemHealth: "99.2%",
};

export const wasteTrendData = [
  { month: "Jan", organic: 34, plastic: 28, metal: 12, paper: 20 },
  { month: "Feb", organic: 38, plastic: 31, metal: 15, paper: 22 },
  { month: "Mar", organic: 42, plastic: 35, metal: 18, paper: 25 },
  { month: "Apr", organic: 45, plastic: 33, metal: 16, paper: 28 },
  { month: "May", organic: 50, plastic: 40, metal: 20, paper: 30 },
  { month: "Jun", organic: 55, plastic: 44, metal: 22, paper: 32 },
];

export const recentActivities = [
  {
    id: 1,
    user: "Driver David Miller",
    action: "Emptied BIN-101 (Central Market)",
    timestamp: "10 minutes ago",
    type: "collection",
  },
  {
    id: 2,
    user: "Factory Alpha Sorter",
    action: "AI optical sorter calibrated to 98.6% accuracy",
    timestamp: "25 minutes ago",
    type: "system",
  },
  {
    id: 3,
    user: "System Alert",
    action: "BIN-107 reached critical 95% capacity",
    timestamp: "40 minutes ago",
    type: "alert",
  },
  {
    id: 4,
    user: "Admin Alex Morgan",
    action: "Dispatched Truck #4 for Zone B route",
    timestamp: "1 hour ago",
    type: "dispatch",
  },
];
