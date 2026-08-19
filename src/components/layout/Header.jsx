import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Search, ChevronDown, UserCheck, Shield, Factory, Truck } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Header = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const handleSwitchRole = (newRole) => {
    login(newRole, user?.username || "User");
    setShowRoleMenu(false);
    if (newRole === "Admin") {
      navigate("/admin");
    } else if (newRole === "Factory Worker") {
      navigate("/factory");
    } else {
      navigate("/driver");
    }
  };

  return (
    <header className="fixed left-64 right-0 top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white/95 px-8 backdrop-blur">
      {/* Search */}
      <div className="flex w-80 items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="Search anything..."
          className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">
        {/* Notification */}
        <button className="relative flex h-10 w-10 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-100">
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-white" />
        </button>

        {/* User Role Switcher Dropdown */}
        <div className="relative border-l border-gray-200 pl-5">
          <button
            onClick={() => setShowRoleMenu(!showRoleMenu)}
            className="flex items-center gap-3 rounded-xl p-1.5 hover:bg-gray-50 transition"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">
              {user?.username?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold text-gray-800">
                {user?.username}
              </p>
              <p className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                {user?.role}
              </p>
            </div>

            <ChevronDown size={16} className="text-gray-400" />
          </button>

          {/* Switcher Dropdown Menu */}
          {showRoleMenu && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-gray-100 bg-white p-2 shadow-xl z-50">
              <div className="px-3 py-2 border-b border-gray-100">
                <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                  Switch Active Role
                </p>
              </div>

              <div className="mt-1 space-y-1">
                <button
                  onClick={() => handleSwitchRole("Admin")}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    user?.role === "Admin"
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Shield size={16} /> Administrator
                </button>

                <button
                  onClick={() => handleSwitchRole("Factory Worker")}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    user?.role === "Factory Worker"
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Factory size={16} /> Factory Worker
                </button>

                <button
                  onClick={() => handleSwitchRole("Driver")}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    user?.role === "Driver"
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Truck size={16} /> Driver
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;