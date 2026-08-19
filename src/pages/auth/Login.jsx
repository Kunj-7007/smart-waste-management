import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Recycle,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  Factory,
  Truck,
  KeyRound,
  CheckCircle2,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");
  const [showPassword, setShowPassword] = useState(false);

  const fillDemoCredentials = (demoUsername, demoPassword, demoRole) => {
    setUsername(demoUsername);
    setPassword(demoPassword);
    setRole(demoRole);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Please enter username and password.");
      return;
    }

    login(role, username, password);

    if (role === "Admin") {
      navigate("/admin");
    } else if (role === "Factory Worker") {
      navigate("/factory");
    } else {
      navigate("/driver");
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7f5]">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT SIDE - BRANDING */}
        <div className="relative hidden overflow-hidden bg-emerald-700 lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-600 opacity-40" />
          <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-emerald-800 opacity-50" />

          <div className="relative z-10 p-12">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-emerald-700">
                <Recycle size={26} strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">SmartWaste</h1>
                <p className="text-xs text-emerald-100">Intelligent Waste Management</p>
              </div>
            </div>
          </div>

          <div className="relative z-10 px-12 pb-20">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-200">
              Smart • Sustainable • Connected
            </p>

            <h2 className="max-w-xl text-5xl font-bold leading-tight text-white">
              Building a smarter
              <span className="block text-emerald-200">waste management</span>
              ecosystem.
            </h2>

            <p className="mt-6 max-w-lg text-base leading-7 text-emerald-100">
              Monitor waste classification, manage smart bins, optimize collection routes and connect your entire waste management operation from one platform.
            </p>

            <div className="mt-10 flex gap-8">
              <div className="flex items-center gap-2 text-sm text-emerald-100">
                <Factory size={18} /> Smart Sorting
              </div>
              <div className="flex items-center gap-2 text-sm text-emerald-100">
                <Truck size={18} /> Smart Collection
              </div>
            </div>
          </div>

          <div className="relative z-10 p-12 text-xs text-emerald-200">
            IoT Enabled Waste Management Platform
          </div>
        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-10">
          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <Recycle size={24} />
              </div>
              <div>
                <h1 className="font-bold text-gray-900">SmartWaste</h1>
                <p className="text-xs text-gray-500">Management System</p>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                Welcome back
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-gray-500">
                Sign in to access your SmartWaste portal.
              </p>
            </div>

            {/* DEMO CREDENTIALS BOX */}
            <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 mb-2">
                <KeyRound size={16} className="text-emerald-700" />
                <span>Demo System Passwords & Usernames:</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => fillDemoCredentials("admin", "admin123", "Admin")}
                  className="rounded-xl border border-emerald-200 bg-white p-2 text-left hover:bg-emerald-100/50 transition"
                >
                  <p className="text-[11px] font-bold text-gray-800">Admin</p>
                  <p className="text-[10px] text-gray-500">admin / admin123</p>
                </button>

                <button
                  type="button"
                  onClick={() => fillDemoCredentials("factory", "factory123", "Factory Worker")}
                  className="rounded-xl border border-emerald-200 bg-white p-2 text-left hover:bg-emerald-100/50 transition"
                >
                  <p className="text-[11px] font-bold text-gray-800">Factory</p>
                  <p className="text-[10px] text-gray-500">factory / factory123</p>
                </button>

                <button
                  type="button"
                  onClick={() => fillDemoCredentials("driver", "driver123", "Driver")}
                  className="rounded-xl border border-emerald-200 bg-white p-2 text-left hover:bg-emerald-100/50 transition"
                >
                  <p className="text-[11px] font-bold text-gray-800">Driver</p>
                  <p className="text-[10px] text-gray-500">driver / driver123</p>
                </button>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              {/* Username */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Username
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username (e.g. admin)"
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                />
              </div>

              {/* Password */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password (e.g. admin123)"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 pr-10 text-xs outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Role Selection */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Login Portal
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50"
                >
                  <option value="Admin">Administrator</option>
                  <option value="Factory Worker">Factory Worker</option>
                  <option value="Driver">Driver</option>
                </select>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700 hover:shadow-md"
              >
                Sign in <ArrowRight size={16} />
              </button>
            </form>

            {/* Link to Sign Up */}
            <p className="mt-6 text-center text-xs text-gray-500">
              Don't have an account?{" "}
              <Link to="/register" className="font-semibold text-emerald-600 hover:text-emerald-700">
                Sign up here
              </Link>
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-3.5">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-emerald-600" />
              <div>
                <p className="text-xs font-semibold text-emerald-800">Protected Portal</p>
                <p className="mt-0.5 text-[11px] leading-4 text-emerald-700">
                  Your credentials are saved locally. You can also register a new account to test sign-up.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;