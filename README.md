# ♻️ Smart Waste Management System
### *IoT-Enabled Smart Waste Sorting & Autonomous Collection Route Optimization*

---

## 🎯 Project Objective

Traditional municipal waste management faces severe challenges: inaccurate manual waste segregation, rapid landfill saturation, un-optimized collection routes leading to excessive fuel consumption, and an absence of real-time monitoring across municipal bins and recycling facilities.

The **Smart Waste Management System** is an end-to-end intelligent ecosystem designed to modernize waste operations through **Computer Vision**, **IoT-enabled hardware actuation**, and **role-based dispatch & analytics portals**. 

### Key Objectives:
1. **Automated Edge Classification**: Eliminate manual sorting risks and human error by identifying waste categories (Metal,Paper,Plastic,Organic) in real-time.
2. **Physical Sorting Automation**: Actuate sorting flaps/diverters using an **Arduino Uno** and **servo motors** directly coordinated by vision inference.
3. **IoT Smart Bin Monitoring**: Continuously track bin fill-levels across urban zones and trigger alerts before bins overflow.
4. **Route & Fleet Optimization**: Guide collection drivers through the shortest, fuel-efficient paths prioritized by bin urgency (>80% capacity).
5. **Operational Transparency**: Provide multi-stakeholder dashboards for Administrators, Factory Workers, and Drivers.

---

## 🌟 Key Features

### 🏢 1. Administrator Portal (`/admin`)
- **Central Telemetry Dashboard**: Real-time city-wide metrics, overall recycling diversion rates, active smart bin alerts, and collection fleet statuses.
- **Role-Based User Management (`/admin/users`)**: Manage operational access and role privileges for Admins, Factory Operators, and Drivers.
- **Waste & Material Analytics (`/admin/waste-overview`)**: Deep-dive analytics on material breakdown (PET, HDPE, Metals, Organics) with interactive Recharts.
- **Plant & Facility Monitoring (`/admin/factory-monitoring`)**: Live status across processing plants, conveyor speeds, optical sorter efficiency, and AI accuracy.
- **Fleet & Collection Management (`/admin/collection-management`)**: Dispatch collection trucks, monitor vehicle load capacities, and manage regional assignments.
- **Compliance Reports & Settings (`/admin/reports`, `/admin/settings`)**: Export environmental reports and configure IoT alert threshold percentages.

---

### 🏭 2. Factory Worker Portal (`/factory`)
- **Live AI Optical Stream (`/factory/live-classification`)**: Simulated camera feed with real-time bounding box overlays, detected material classification, and confidence scoring.
- **Material Purity & Composition Analysis (`/factory/waste-analysis`)**: Instant purity breakdown comparing contamination rates across sorting lines.
- **Sorting History Logs (`/factory/sorting-history`)**: Detailed audit trail of classified and diverted items with timestamps and confidence scores.
- **Sorter Telemetry & Health (`/factory/system-status`)**: Monitoring of pneumatic diverter pressure, motor RPM, optical camera FPS, and sensor health.

---

### 🚛 3. Driver Dispatch Portal (`/driver`)
- **Driver Dashboard (`/driver`)**: Active vehicle telemetry, assigned route progress, truck capacity meter, and quick-dispatch actions.
- **Smart Bin Map & Monitoring (`/driver/bin-monitoring`)**: Urban bin fill levels sorted by status (Normal, Warning, Critical).
- **Optimized Collection Route (`/driver/collection-route`)**: Navigation interface detailing the optimal shortest-path collection sequence to minimize fuel usage and transit time.
- **Urgent Priority Queue (`/driver/priority-bins`)**: Dedicated action list for bins that have crossed 80% capacity threshold.
- **Driver Analytics & Logs (`/driver/collection-history`, `/driver/analytics`)**: Historical trip logs, collected tonnage metrics, and shift efficiency ratings.

---

## 🛠️ Technology Stack

```
┌────────────────────────────────────────────────────────────────────────┐
│                        SMART WASTE ARCHITECTURE                        │
├──────────────────┬──────────────────────┬──────────────────────────────┤
│  HARDWARE LAYER  │    AI / ML ENGINE    │   FRONTEND & WEB PLATFORM    │
├──────────────────┼──────────────────────┼──────────────────────────────┤
│ • Arduino Uno    │ • OpenCLIP ViT-B/16  │ • React 19 + Vite 8          │
│ • Servo Motors   │ • Fine-Tuned Weights │ • Tailwind CSS v4            │
│ • Fill Sensors   │ • Zero-Shot + SFT    │ • React Router v7            │
│ • Serial Protocol│ • Edge Python Bridge │ • Recharts + Lucide Icons    │
└──────────────────┴──────────────────────┴──────────────────────────────┘
```

### 1. 🤖 AI / Computer Vision (Waste Classification)
- **Model Backbone**: **OpenCLIP ViT-B/16** (Vision Transformer with 16x16 patch projection).
- **Fine-Tuning & Customization**: Pre-trained on massive multi-modal image-text datasets and subsequently **fine-tuned on specialized waste & recycling datasets** to classify:
  - **Plastics**: PET (bottles), HDPE (containers/jugs), LDPE, PP
  - **Metals**: Aluminum cans, Tin, Scrap metal
  - **Glass**: Clear, Amber, and Green glass bottles/jars
  - **Paper & Cardboard**: Corrugated boxes, Mixed paper
  - **Organic / Compostable**: Food waste, Agricultural biomass
- **Pipeline**: Image Feed ➔ Feature Embedding ➔ ViT-B/16 Classifier ➔ Material Category + Confidence ➔ Serial Trigger to Arduino.

### 2. ⚡ Hardware & Actuation
- **Microcontroller**: **Arduino Uno (ATmega328P)** acting as the real-time edge controller.
- **Actuators**: **High-Torque Servo Motors (e.g., SG90 / MG996R)** configured as physical diversion gates and smart bin sorting flaps that rotate to specific angle coordinates ($0^\circ, 45^\circ, 90^\circ, 135^\circ, 180^\circ$) corresponding to the classified waste category.
- **Sensors**: Ultrasonic distance sensors (HC-SR04) for smart bin fill-level telemetry.
- **Communication Protocol**: USB Serial Communication (`pySerial` / WebSerial) bridging AI inference outputs to Arduino pin controls.

### 3. 💻 Frontend & Web Platform
- **Core Framework**: **React 19** (`react`, `react-dom`)
- **Build Tool**: **Vite 8** with ultra-fast Hot Module Replacement (HMR)
- **Styling**: **Tailwind CSS v4** (`@tailwindcss/vite`, `tailwindcss`)
- **Navigation & Routing**: **React Router DOM v7** (Role-protected routes and navigation)
- **Data Visualization**: **Recharts** (Interactive pie, line, and bar charts for waste telemetry)
- **Iconography**: **Lucide React**
- **Code Linter**: **Oxlint**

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
├── .oxlintrc.json              # Linter configuration
├── index.html                  # HTML entry point
├── package.json                # Project dependencies and npm scripts
├── vite.config.js              # Vite & Tailwind CSS plugins
└── README.md
```

---

## 🚀 Setup & Installation Instructions

### 1. Web Application Setup

#### Step 1: Clone Repository & Open Directory
```bash
git clone https://github.com/Kunj-7007/smart-waste-management.git
cd smart-waste-management
```

#### Step 2: Install Node Dependencies
```bash
npm install
```

#### Step 3: Start the Development Server
```bash
npm run dev
```
Open **`http://localhost:5173`** in your browser.

#### Step 4: Production Build (Optional)
```bash
npm run build
```

---

### 2. Demo Credentials

The platform includes pre-configured demo credentials accessible directly via one-click buttons on the login screen:

| Role Portal | Username | Password | Default Redirect | Privileges |
| :--- | :--- | :--- | :--- | :--- |
| **Administrator** | `admin` | `admin123` | `/admin` | Complete access to Admin, Factory, & Driver portals |
| **Factory Worker** | `factory` | `factory123` | `/factory` | Factory telemetry, live optical stream & material logs |
| **Driver Dispatch** | `driver` | `driver123` | `/driver` | Collection navigation, urgent bin queue, shift stats |

---

### 3. Hardware & Edge Setup (Arduino & Servo)

#### Pinout Configuration:
- **Servo Motor Signal Pin**: Digital Pin `9` on Arduino Uno
- **Servo Power (VCC / GND)**: `5V` (External supply recommended for high torque) and `GND`
- **Ultrasonic Sensor (Optional Bin Telemetry)**: `Trig -> Pin 7`, `Echo -> Pin 8`

---

## 📊 Current Implementation Status

| Module / Component | Status | Description |
| :--- | :---: | :--- |
| **Authentication & Role Guards** | ✅ Completed | Fully functional JWT/Session-style role routing for Admin, Factory, & Driver. |
| **Admin Portal & Dashboards** | ✅ Completed | City metrics, user management, factory overview, and bin telemetry grids. |
| **Factory Live AI Optical Feed** | ✅ Completed | Real-time simulation stream with ViT bounding boxes, confidence tags, & logs. |
| **Material Composition Breakdown** | ✅ Completed | Recharts-powered analytics for plastic, glass, metal, paper, and organic purity. |
| **Driver Route Optimization** | ✅ Completed | Shortest-path stop planning, priority bin queue (>80%), and trip analytics. |
| **Model Fine-Tuning Pipeline** | ✅ Completed | OpenCLIP ViT-B/16 adaptation for multi-class waste material detection. |
| **Arduino & Servo Physical Actuation** | ✅ Completed | Serial protocol integration with servo gate angles mapped to material classes. |
| **Live WebSocket Telemetry** | 🔄 In Progress | Transitioning mock real-time feeds into production MQTT/WebSocket streaming. |
| **GPS Live Fleet Tracking** | 🔄 Planned | Real-time GPS coordinates stream from mobile driver units onto Leaflet/Mapbox. |

---
