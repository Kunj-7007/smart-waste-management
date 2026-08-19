import { Navigate, Route, Routes } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// Admin Pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import Users from "../pages/admin/Users";
import WasteOverview from "../pages/admin/WasteOverview";
import FactoryMonitoring from "../pages/admin/FactoryMonitoring";
import AdminBinMonitoring from "../pages/admin/BinMonitoring";
import CollectionManagement from "../pages/admin/CollectionManagement";
import AdminReports from "../pages/admin/Reports";
import Settings from "../pages/admin/Settings";

// Factory Pages
import FactoryDashboard from "../pages/factory/FactoryDashboard";
import LiveClassification from "../pages/factory/LiveClassification";
import WasteAnalysis from "../pages/factory/WasteAnalysis";
import SortingHistory from "../pages/factory/SortingHistory";
import SystemStatus from "../pages/factory/SystemStatus";
import FactoryReports from "../pages/factory/Reports";

// Driver Pages
import DriverDashboard from "../pages/driver/DriverDashboard";
import DriverBinMonitoring from "../pages/driver/BinMonitoring";
import CollectionRoute from "../pages/driver/CollectionRoute";
import PriorityBins from "../pages/driver/PriorityBins";
import CollectionHistory from "../pages/driver/CollectionHistory";
import Analytics from "../pages/driver/Analytics";

import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Admins can access all portals; others can only access their allowed roles
  if (user.role !== "Admin" && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Default */}
      <Route
        path="/"
        element={
          user ? (
            user.role === "Admin" ? (
              <Navigate to="/admin" replace />
            ) : user.role === "Factory Worker" ? (
              <Navigate to="/factory" replace />
            ) : (
              <Navigate to="/driver" replace />
            )
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <Users />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/waste-overview"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <WasteOverview />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/factory-monitoring"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <FactoryMonitoring />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/bin-monitoring"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <AdminBinMonitoring />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/collection-management"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <CollectionManagement />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/reports"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <AdminReports />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/settings"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <Settings />
          </ProtectedRoute>
        }
      />

      {/* Factory Routes */}
      <Route
        path="/factory"
        element={
          <ProtectedRoute allowedRoles={["Factory Worker"]}>
            <FactoryDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/factory/live-classification"
        element={
          <ProtectedRoute allowedRoles={["Factory Worker"]}>
            <LiveClassification />
          </ProtectedRoute>
        }
      />
      <Route
        path="/factory/waste-analysis"
        element={
          <ProtectedRoute allowedRoles={["Factory Worker"]}>
            <WasteAnalysis />
          </ProtectedRoute>
        }
      />
      <Route
        path="/factory/sorting-history"
        element={
          <ProtectedRoute allowedRoles={["Factory Worker"]}>
            <SortingHistory />
          </ProtectedRoute>
        }
      />
      <Route
        path="/factory/system-status"
        element={
          <ProtectedRoute allowedRoles={["Factory Worker"]}>
            <SystemStatus />
          </ProtectedRoute>
        }
      />
      <Route
        path="/factory/reports"
        element={
          <ProtectedRoute allowedRoles={["Factory Worker"]}>
            <FactoryReports />
          </ProtectedRoute>
        }
      />

      {/* Driver Routes */}
      <Route
        path="/driver"
        element={
          <ProtectedRoute allowedRoles={["Driver"]}>
            <DriverDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/driver/bin-monitoring"
        element={
          <ProtectedRoute allowedRoles={["Driver"]}>
            <DriverBinMonitoring />
          </ProtectedRoute>
        }
      />
      <Route
        path="/driver/collection-route"
        element={
          <ProtectedRoute allowedRoles={["Driver"]}>
            <CollectionRoute />
          </ProtectedRoute>
        }
      />
      <Route
        path="/driver/priority-bins"
        element={
          <ProtectedRoute allowedRoles={["Driver"]}>
            <PriorityBins />
          </ProtectedRoute>
        }
      />
      <Route
        path="/driver/collection-history"
        element={
          <ProtectedRoute allowedRoles={["Driver"]}>
            <CollectionHistory />
          </ProtectedRoute>
        }
      />
      <Route
        path="/driver/analytics"
        element={
          <ProtectedRoute allowedRoles={["Driver"]}>
            <Analytics />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
