import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const collectionData = [
  { day: "Mon", weight: 2.4 },
  { day: "Tue", weight: 3.1 },
  { day: "Wed", weight: 2.8 },
  { day: "Thu", weight: 3.6 },
  { day: "Fri", weight: 4.2 },
  { day: "Sat", weight: 3.9 },
  { day: "Sun", weight: 1.8 },
];

const CollectionChart = () => {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-4">
        <h3 className="text-base font-bold text-gray-900">
          Daily Collection Output (Tons)
        </h3>
        <p className="text-xs text-gray-400">
          Driver route throughput for current week
        </p>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={collectionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                borderRadius: "12px",
                border: "1px solid #f1f5f9",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="weight" name="Tons Collected" fill="#10b981" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CollectionChart;
