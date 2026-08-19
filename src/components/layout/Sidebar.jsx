import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Factory,
  Recycle,
  Truck,
  BarChart3,
  Users,
  Settings,
  LogOut,
  Camera,
  Trash2,
  Route,
  ClipboardList,
  Activity,
  PackageCheck,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const adminLinks = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { name: "Users", path: "/admin/users", icon: Users },
    { name: "Waste Overview", path: "/admin/waste-overview", icon: Recycle },
    { name: "Factory Monitoring", path: "/admin/factory-monitoring", icon: Factory },
    { name: "Bin Monitoring", path: "/admin/bin-monitoring", icon: Trash2 },
    { name: "Collection Management", path: "/admin/collection-management", icon: Truck },
    { name: "Reports", path: "/admin/reports", icon: BarChart3 },
    { name: "Settings", path: "/admin/settings", icon: Settings },
  ];

  const factoryLinks = [
    { name: "Dashboard", path: "/factory", icon: LayoutDashboard },
    { name: "Live Classification", path: "/factory/live-classification", icon: Camera },
    { name: "Waste Analysis", path: "/factory/waste-analysis", icon: BarChart3 },
    { name: "Sorting History", path: "/factory/sorting-history", icon: ClipboardList },
    { name: "System Status", path: "/factory/system-status", icon: Activity },
    { name: "Reports", path: "/factory/reports", icon: BarChart3 },
  ];

  const driverLinks = [
    { name: "Dashboard", path: "/driver", icon: LayoutDashboard },
    { name: "Bin Monitoring", path: "/driver/bin-monitoring", icon: Trash2 },
    { name: "Collection Route", path: "/driver/collection-route", icon: Route },
    { name: "Priority Bins", path: "/driver/priority-bins", icon: PackageCheck },
    { name: "Collection History", path: "/driver/collection-history", icon: ClipboardList },
    { name: "Analytics", path: "/driver/analytics", icon: BarChart3 },
  ];

  let links = adminLinks;

  if (location.pathname.startsWith("/factory")) {
    links = factoryLinks;
  } else if (location.pathname.startsWith("/driver")) {
    links = driverLinks;
  } else if (location.pathname.startsWith("/admin")) {
    links = adminLinks;
  } else if (user?.role === "Factory Worker") {
    links = factoryLinks;
  } else if (user?.role === "Driver") {
    links = driverLinks;
  }

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-gray-200 bg-white">
      {/* Logo */}
      <div className="flex h-20 items-center border-b border-gray-100 px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <Recycle size={22} strokeWidth={2.5} />
          </div>

          <div>
            <h1 className="text-sm font-bold text-gray-900">SmartWaste</h1>
            <p className="text-[11px] font-medium text-gray-500">Management System</p>
          </div>
        </div>
      </div>

      {/* Role Badge */}
      <div className="mx-4 mt-5 rounded-xl bg-emerald-50 px-4 py-3">
        <p className="text-[11px] font-medium uppercase tracking-wide text-emerald-600">
          Logged in as
        </p>
        <p className="mt-1 text-sm font-semibold text-gray-800">
          {user?.role}
        </p>
      </div>

      {/* Navigation */}
      <nav className="mt-6 flex-1 space-y-1 overflow-y-auto px-3">
        {links.map((link) => {
          const Icon = link.icon;
          const isExactEnd = link.path === "/admin" || link.path === "/factory" || link.path === "/driver";

          return (
            <NavLink
              key={link.path}
              to={link.path}
              end={isExactEnd}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-gray-600 hover:bg-gray-50 hover:text-emerald-700"
                }`
              }
            >
              <Icon size={18} strokeWidth={2} />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="border-t border-gray-100 p-3">
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;