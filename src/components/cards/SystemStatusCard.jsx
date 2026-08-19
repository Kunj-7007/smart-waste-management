import { Activity, Gauge, Zap, ShieldCheck } from "lucide-react";

const SystemStatusCard = ({ title, value, status, icon: Icon, unit }) => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
          {title}
        </span>
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <Icon size={18} />
        </div>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-2xl font-bold text-gray-900">{value}</span>
        {unit && <span className="text-xs font-medium text-gray-400">{unit}</span>}
      </div>

      <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
        <ShieldCheck size={15} />
        <span>Status: {status}</span>
      </div>
    </div>
  );
};

export default SystemStatusCard;
