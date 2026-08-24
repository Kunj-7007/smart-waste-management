# ♻️ Smart Waste Management System
### *IoT-Enabled Smart Waste Sorting & Autonomous Collection Route Optimization*

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React_19_+_Vite_8-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Styling-Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/AI_Vision-OpenCLIP_ViT--B/16-FF6F00?style=for-the-badge&logo=pytorch&logoColor=white" alt="OpenCLIP ViT" />
  <img src="https://img.shields.io/badge/Hardware-Arduino_Uno_+_Servo-00979D?style=for-the-badge&logo=arduino&logoColor=white" alt="Arduino Uno" />
  <img src="https://img.shields.io/badge/Edge_Bridge-Python_PySerial-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python PySerial" />
</p>

---

## 🎯 Project Objective

Traditional municipal waste management faces severe challenges: inaccurate manual segregation at source, rapid landfill saturation, un-optimized collection routes resulting in excessive fuel emissions, and a lack of unified real-time monitoring across city bins and processing plants.

The **Smart Waste Management System** provides an end-to-end cyber-physical ecosystem combining:
1. **Vision Transformer-based Edge AI** for accurate, multi-class material categorization.
2. **Automated Microcontroller Actuation** (Arduino Uno + Servo deflector) to physically sort waste into segregated bins.
3. **IoT Smart Bin Monitoring** to track fill-level telemetry and prevent overflows.
4. **Autonomous Route Optimization** to guide collection drivers along the shortest, fuel-efficient paths prioritized by bin urgency (>80% capacity).
5. **Multi-Role Web Platform** with tailored dashboards for Administrators, Factory Workers, and Driver Dispatchers.

---

## 🏗️ System Architecture & Workflow

```
                               ┌────────────────────────┐
                               │   Webcam / Camera Feed │
                               │  (1280x720 Central ROI)│
                               └───────────┬────────────┘
                                           │
                                           ▼
                               ┌────────────────────────┐
                               │  OpenCLIP ViT-B/16 AI  │
                               │   (clasiffication.py)  │
                               │  • Text-Prompt Cosine  │
                               │  • 1.0s Multi-Frame Avg│
                               │  • Confidence > 50%    │
                               └───────────┬────────────┘
                                           │ Serial String ("METAL", "PAPER", "PLASTIC")
                                           ▼
                               ┌────────────────────────┐
                               │  Arduino Uno (ATmega)  │
                               │ (3materials_only.ino)  │
                               └───────────┬────────────┘
                                           │ Smooth PWM Stepping
                                           ▼
                               ┌────────────────────────┐
                               │ Servo Deflector Flap   │
                               │ • 0°   : Neutral / None│
                               │ • 45°  : Metal Bin     │
                               │ • 90°  : Paper Bin     │
                               │ • 135° : Plastic Bin   │
                               └────────────────────────┘
```

---

## 🌟 Key Platform Features

### 🏢 1. Administrator Portal (`/admin`)
- **Central Telemetry Dashboard**: Real-time city-wide waste statistics, recycling diversion rates, active IoT bin alert status, and collection fleet capacity.
- **User & Access Management (`/admin/users`)**: Role-based access control (RBAC) across Admins, Factory Operators, and Collection Drivers.
- **Waste & Material Analytics (`/admin/waste-overview`)**: Composition breakdowns and diversion rate trends visualized with dynamic Recharts.
- **Plant & Facility Monitoring (`/admin/factory-monitoring`)**: Live status across processing facilities, conveyor speeds, optical sorter efficiency, and AI accuracy.
- **Fleet & Collection Dispatch (`/admin/collection-management`)**: Truck load tracking, regional zone assignments, and emergency dispatch actions.
- **Compliance Reports & Settings (`/admin/reports`, `/admin/settings`)**: Export environmental sustainability reports and configure IoT alert thresholds.

---

### 🏭 2. Factory Worker Portal (`/factory`)
- **Live AI Optical Stream (`/factory/live-classification`)**: Simulated camera feed with real-time bounding box overlays, detected material classification, and confidence scoring.
- **Material Purity & Composition Analysis (`/factory/waste-analysis`)**: Purity scores across Metal, Paper, Plastic, and Organic streams with contamination alerts.
- **Sorting History Logs (`/factory/sorting-history`)**: Detailed audit logs of all classified and diverted items with timestamps and confidence scores.
- **Sorter Telemetry & System Health (`/factory/system-status`)**: Monitoring of pneumatic diverter pressure, motor RPM, optical camera FPS, and sensor health.

---

### 🚛 3. Driver Dispatch Portal (`/driver`)
- **Driver Dashboard (`/driver`)**: Active vehicle telemetry, assigned route progress, truck load capacity meter, and quick-dispatch queue.
- **Smart Bin Map & Monitoring (`/driver/bin-monitoring`)**: Urban bin fill levels categorized by status (Normal, Warning, Critical).
- **Optimized Collection Route (`/driver/collection-route`)**: Navigation interface detailing the optimal shortest-path collection sequence to minimize fuel consumption.
- **Urgent Priority Queue (`/driver/priority-bins`)**: Dedicated action list for bins exceeding the 80% capacity threshold.
- **Driver Analytics & Logs (`/driver/collection-history`, `/driver/analytics`)**: Historical trip records, collected tonnage metrics, and shift efficiency ratings.

---

## 🛠️ Technology Stack Breakdown

| Layer | Technologies & Tools | Description |
| :--- | :--- | :--- |
| **Frontend Web App** | React 19, Vite 8, Tailwind CSS v4, React Router v7 | High-performance, responsive multi-role dashboard UI |
| **Data Visualization** | Recharts, Lucide React | Interactive charts, telemetry gauges, and clean iconography |
| **AI / Vision Classifier** | OpenCLIP (`ViT-B/16`, weights: `laion2b_s34b_b88k`), PyTorch | Zero-shot / fine-tuned vision-language model for material identification |
| **Edge Vision Script** | Python 3, OpenCV (`cv2`), PIL, Tkinter | ROI frame extraction, temporal averaging (10 frames/sec), and desktop GUI |
| **Microcontroller & Serial** | Arduino Uno (ATmega328P), PySerial | Real-time serial command decoding (`COM13` @ 9600 baud) |
| **Physical Actuators** | High-Torque Servo Motor (SG90 / MG996R) | Multi-angle sorting deflector gate with smooth degree stepping |

---

## 🤖 AI & Hardware Implementation Details

### 1. Vision Engine (`clasiffication.py`)
- **Model**: `OpenCLIP ViT B-16`.
- **Classification Categories**:
  - `NONE`: Background / empty conveyor surface.
  - `METAL`: Beverage cans, aluminum, steel, shiny metallic objects.
  - `PLASTIC`: Bottles, containers, molded polymers, packaging.
  - `PAPER`: Cardboard, newspapers, printed sheets, cartons.
- **Prompt Ensembles**: Computes normalized text embeddings by averaging extensive prompt lists per category for robust zero-shot generalization.
- **Temporal Averaging**: Captures video for 1.0 second, samples 10 frames across the central region of interest (`ROI_SCALE = 0.65`), computes cosine similarity against text embeddings, and averages softmax probabilities.
- **Safety Filters**: Only sends a serial trigger if `confidence >= 0.50` and class is not `NONE`.
- **Simulation Fallback**: If Arduino is not plugged in, the system gracefully enters **Simulation Mode** without crashing.

### 2. Physical Actuation (`3materials_only/3materials_only.ino`)
- **Signal Pin**: Digital Pin `9` on Arduino Uno.
- **Deflector Angle Mapping**:
  - `0°` : Neutral / Initial (`NONE` or `RESET`)
  - `45°` : Metal Compartment
  - `90°` : Paper / Cardboard Compartment
  - `135°` : Plastic Compartment
- **Smooth Step Motion**: Increments degree-by-degree with a `10ms` delay to prevent mechanical shock to servo gears.
- **Sorting Delay**: Holds deflector for `SORT_DELAY = 1500ms` for item drop-through before returning to `0°`.

---

## 📁 Repository Structure

```text
smart-waste-management/
│
├── 3materials_only/
│   └── 3materials_only.ino     # Arduino C++ sketch for 4-angle servo sorting
│
├── public/                     # Static assets & public media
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
└── README.md                   # Project documentation
```

---

## 🚀 Setup & Execution Guide

### 1. Web Application Setup

```bash
# 1. Clone repository
git clone https://github.com/Kunj-7007/smart-waste-management.git
cd smart-waste-management

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```
Open **`http://localhost:5173`** in your browser.

#### Demo Credentials:
| Portal Role | Username | Password | Role Dropdown | Accessible Routes |
| :--- | :--- | :--- | :--- | :--- |
| **Administrator** | `admin` | `admin123` | `Admin` | `/admin`, `/factory`, `/driver` (Full Access) |
| **Factory Worker** | `factory` | `factory123` | `Factory Worker` | `/factory` (Live Vision, Sorter Status) |
| **Driver Dispatch** | `driver` | `driver123` | `Driver` | `/driver` (Route Map, Urgent Bins) |

---

### 2. Python Vision Engine (AI Classification)

```bash
# 1. Create and activate a Python virtual environment (optional but recommended)
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

# 2. Install required Python packages
pip install torch torchvision open_clip_torch opencv-python pillow pyserial

# 3. Check COM port in clasiffication.py (Line 16)
# e.g., SERIAL_PORT = "COM13" or "/dev/ttyUSB0"

# 4. Launch the AI classifier GUI
python clasiffication.py
```
*Click **START** in the Tkinter popup to begin webcam capture and real-time classification.*

---

### 3. Arduino Hardware Setup

1. Connect your **Arduino Uno** to your computer via USB.
2. Wire the servo motor:
   - **Signal Pin** ➔ Arduino Digital Pin `9`
   - **VCC (Power)** ➔ `5V` (External supply recommended for high-torque servos)
   - **GND** ➔ Arduino `GND`
3. Open [`3materials_only/3materials_only.ino`](file:///e:/Hackathon/SIH%202k26/UI/smart-waste-management/3materials_only/3materials_only.ino) in **Arduino IDE**.
4. Select board **Arduino Uno** and your matching COM port.
5. Click **Upload** (Verify baud rate is set to `9600`).

---

## 📊 Current Implementation Status

| Module / Feature | Status | Description |
| :--- | :---: | :--- |
| **Role-Based Web Portals** | ✅ Complete | Dynamic routing, authentication state, and dedicated Admin, Factory, & Driver views |
| **OpenCLIP ViT-B/16 AI Engine** | ✅ Complete | Zero-shot & fine-tuned multi-prompt ensemble with temporal confidence averaging |
| **Serial Communication Bridge** | ✅ Complete | PySerial string dispatcher with auto-fallback to simulation mode when unplugged |
| **Arduino Servo Sorting Flap** | ✅ Complete | 4-angle deflector positioning with smooth degree stepping & drop delay |
| **Interactive Telemetry Dashboards**| ✅ Complete | Recharts-powered composition analysis, throughput metrics, and bin status heatmaps |
| **MQTT / WebSocket Live Streaming**| 🔄 In Progress| Upgrading simulated UI feeds to direct WebSocket telemetry broadcast |
| **Hardware GPS Fleet Tracking** | 🔄 Planned | Live GPS driver location plotting onto interactive map views |
| **Optimized Driver Route Planning**| 🔄 Planned | Priority-queued shortest path collection sequence for bins >80% capacity |

---
