import { Camera, Cpu, FileText, Wrench, Package } from "lucide-react";
import StatusBadge from "../common/StatusBadge";

const ClassificationCard = ({ item }) => {
  const getCategoryBadge = (cat) => {
    if (cat === "Paper Related") {
      return {
        bg: "bg-blue-50 text-blue-700 border-blue-200",
        icon: FileText,
      };
    }
    if (cat === "Metal Related") {
      return {
        bg: "bg-amber-50 text-amber-700 border-amber-200",
        icon: Wrench,
      };
    }
    return {
      bg: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: Package,
    };
  };

  const categoryInfo = getCategoryBadge(item.category);
  const CategoryIcon = categoryInfo.icon;

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <Camera size={16} />
          </div>
          <span className="text-xs font-bold text-gray-800">{item.id}</span>
        </div>

        <StatusBadge status={item.status} />
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-gray-900 truncate">{item.item}</h4>
          {item.category && (
            <span
              className={`shrink-0 flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${categoryInfo.bg}`}
            >
              <CategoryIcon size={12} />
              {item.category}
            </span>
          )}
        </div>
        <p className="mt-1.5 text-xs font-medium text-gray-400">
          Target: <span className="text-gray-700 font-semibold">{item.binDestination}</span>
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-gray-50 p-3 text-xs">
        <div className="flex items-center gap-1.5 text-gray-600">
          <Cpu size={15} className="text-emerald-600" />
          <span>AI Confidence</span>
        </div>

        <span className="font-bold text-emerald-600">{item.confidence}%</span>
      </div>
    </div>
  );
};

export default ClassificationCard;
