import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, Activity, CheckCircle2 } from "lucide-react";

const hourlySortingData = [
  { time: "06:00 AM", paper: 420, plastic: 310, metal: 180, purity: 97.5 },
  { time: "08:00 AM", paper: 580, plastic: 450, metal: 240, purity: 98.4 },
  { time: "10:00 AM", paper: 720, plastic: 560, metal: 310, purity: 99.1 },
  { time: "12:00 PM", paper: 690, plastic: 520, metal: 290, purity: 98.8 },
  { time: "02:00 PM", paper: 810, plastic: 610, metal: 360, purity: 99.5 },
  { time: "04:00 PM", paper: 750, plastic: 580, metal: 340, purity: 98.9 },
  { time: "06:00 PM", paper: 620, plastic: 490, metal: 270, purity: 98.2 },
];

const SortingTrendChart = () => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm mb-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-gray-900">
              Shift Sorting Throughput & AI Purity Analysis
            </h3>
            <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
              <Activity size={12} className="animate-pulse" /> Live Feed
            </span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            Real-time hourly sorting breakdown per material stream (kg/h) and AI optical accuracy trend
          </p>
        </div>

        {/* Operational Highlights */}
        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 border border-gray-100">
            <TrendingUp size={15} className="text-emerald-600" />
            <div>
              <p className="text-[10px] text-gray-400 uppercase">Peak Throughput</p>
              <p className="text-gray-900 font-bold">1,780 kg/h</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50/60 px-3 py-2 border border-emerald-100">
            <CheckCircle2 size={15} className="text-emerald-600" />
            <div>
              <p className="text-[10px] text-emerald-700 uppercase">Avg AI Purity</p>
              <p className="text-emerald-900 font-bold">98.6%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={hourlySortingData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="paperGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="plasticGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="metalGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="time" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#94a3b8" }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: "#94a3b8" }} unit=" kg" />
            <Tooltip
              formatter={(value, name) => [`${value} kg/h`, name]}
              contentStyle={{
                backgroundColor: "#ffffff",
                borderRadius: "14px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.08)",
                fontSize: "12px",
              }}
            />
            <Legend
              verticalAlign="top"
              align="right"
              height={36}
              iconType="circle"
              formatter={(value) => (
                <span className="text-xs font-semibold text-gray-700 mr-3">
                  {value}
                </span>
              )}
            />
            <Area
              type="monotone"
              dataKey="paper"
              name="Paper / Cardboard Stream"
              stroke="#3b82f6"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#paperGrad)"
            />
            <Area
              type="monotone"
              dataKey="plastic"
              name="Plastic (PET/HDPE) Stream"
              stroke="#10b981"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#plasticGrad)"
            />
            <Area
              type="monotone"
              dataKey="metal"
              name="Metal (Alu/Steel) Stream"
              stroke="#f59e0b"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#metalGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SortingTrendChart;
