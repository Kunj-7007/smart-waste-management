import { TrendingUp, TrendingDown } from "lucide-react";

const StatCard = ({ title, value, change, trend = "up", icon: Icon, description }) => {
  const isUp = trend === "up";

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          {title}
        </span>

        {Icon && (
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Icon size={22} />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-baseline justify-between">
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>

        {change && (
          <div
            className={`flex items-center gap-1 text-xs font-semibold ${
              isUp ? "text-emerald-600" : "text-rose-500"
            }`}
          >
            {isUp ? <TrendingUp size={15} /> : <TrendingDown size={15} />}
            <span>{change}</span>
          </div>
        )}
      </div>

      {description && (
        <p className="mt-2 text-xs text-gray-400 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};

export default StatCard;
