# Smart Waste Management System

An integrated, multi-role web platform for **IoT-Enabled Smart Waste Sorting** and **Autonomous Collection Route Optimization**.

---

## 🌟 Key Features

### 🏢 1. Admin Portal (`/admin`)
- **Central Overview Dashboard**: City-wide waste metrics, recycling rates, active IoT bin alerts, and collection fleet status.
- **User Management**: Role-based access control for Admins, Factory Workers, and Drivers.
- **Waste Overview**: Deep dive into waste composition, diversion metrics, and monthly trends using dynamic Recharts.
- **Factory & Plant Monitoring**: Real-time telemetry across processing plants, conveyor speeds, and AI accuracy.
- **Smart Bin Monitoring**: City-wide IoT bin status grid with urgent pickup alerts.
- **Collection Management**: Fleet tracking, truck load monitoring, and route assignments.
- **Reports & Settings**: Environmental compliance report downloads and IoT alert threshold configuration.

---

### 🏭 2. Factory Worker Portal (`/factory`)
- **Factory Dashboard**: Plant throughput weight, AI classification accuracy score, and optical sorter telemetry.
- **Live Classification Stream**: Simulated real-time optical camera feed with object detection overlays and bounding-box tags.
- **Waste Material Analysis**: Material composition breakdown (Plastic PET/HDPE, Metal, Glass, Paper, Organic) and purity scores.
- **Sorting History**: Comprehensive historical logs of automated item categorizations.
- **System Telemetry**: Motor RPM, optical FPS, pneumatic jet pressure, and sensor health.

---

### 🚛 3. Driver Dispatch Portal (`/driver`)
- **Driver Dashboard**: Assigned vehicle telemetry, route distance remaining, truck load capacity, and priority bin pickup queue.
- **Bin Monitoring**: Urgency-sorted bin fill levels with direct pickup dispatch actions.
- **Collection Route Navigation**: AI-optimized shortest path collection stops to minimize travel distance and fuel consumption.
- **Priority Queue**: Dedicated list of critical bins exceeding 80% capacity.
- **Collection Logs & Analytics**: Pickup completion logs, tonnage collected, and driver efficiency metrics.

---

## 📁 File & Directory Structure

```text
smart-waste-management/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── DashboardLayout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Footer.jsx
│   │   ├── common/
│   │   │   ├── StatCard.jsx
│   │   │   ├── StatusBadge.jsx
│   │   │   ├── DataTable.jsx
│   │   │   ├── PageHeader.jsx
│   │   │   └── Loading.jsx
│   │   ├── charts/
│   │   │   ├── WasteChart.jsx
│   │   │   ├── ClassificationChart.jsx
│   │   │   └── CollectionChart.jsx
│   │   └── cards/
│   │       ├── BinCard.jsx
│   │       ├── ClassificationCard.jsx
│   │       └── SystemStatusCard.jsx
│   ├── data/
│   │   ├── adminData.js
│   │   ├── factoryData.js
│   │   ├── driverData.js
│   │   ├── binData.js
│   │   └── userData.js
│   ├── layouts/
│   │   └── DashboardLayout.jsx
│   ├── pages/
│   │   ├── auth/
│   │   │   └── Login.jsx
│   │   ├── admin/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── Users.jsx
│   │   │   ├── WasteOverview.jsx
│   │   │   ├── FactoryMonitoring.jsx
│   │   │   ├── BinMonitoring.jsx
│   │   │   ├── CollectionManagement.jsx
│   │   │   ├── Reports.jsx
│   │   │   └── Settings.jsx
│   │   ├── factory/
│   │   │   ├── FactoryDashboard.jsx
│   │   │   ├── LiveClassification.jsx
│   │   │   ├── WasteAnalysis.jsx
│   │   │   ├── SortingHistory.jsx
│   │   │   ├── SystemStatus.jsx
│   │   │   └── Reports.jsx
│   │   └── driver/
│   │       ├── DriverDashboard.jsx
│   │       ├── BinMonitoring.jsx
│   │       ├── CollectionRoute.jsx
│   │       ├── PriorityBins.jsx
│   │       ├── CollectionHistory.jsx
│   │       └── Analytics.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md
```

---

## 🛠️ Quick Start

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build
```
