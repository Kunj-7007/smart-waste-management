import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import { Save, Bell, Shield, Sliders } from "lucide-react";

const Settings = () => {
  return (
    <DashboardLayout>
      <PageHeader
        title="System Settings & IoT Config"
        subtitle="Configure system parameters, alert thresholds, and security rules"
        actionButton={
          <button className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 shadow-sm transition">
            <Save size={16} /> Save Changes
          </button>
        }
      />

      <div className="space-y-6 max-w-4xl">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Sliders size={18} className="text-emerald-600" />
            Smart Bin Alert Thresholds
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Warning Threshold (%)
              </label>
              <input
                type="number"
                defaultValue={75}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block font-semibold text-gray-700 mb-2">
                Critical Threshold (%)
              </label>
              <input
                type="number"
                defaultValue={85}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Bell size={18} className="text-emerald-600" />
            Notification Preferences
          </h3>

          <div className="space-y-3 text-xs">
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded text-emerald-600 accent-emerald-600" />
              <span className="font-semibold text-gray-700">Email alerts for bins above 90% fill capacity</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded text-emerald-600 accent-emerald-600" />
              <span className="font-semibold text-gray-700">SMS alerts to drivers on route dispatch</span>
            </label>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
