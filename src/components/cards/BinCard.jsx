import { Battery, MapPin, Recycle, CheckCircle2, AlertTriangle } from "lucide-react";
import StatusBadge from "../common/StatusBadge";

const BinCard = ({ bin, onCollect }) => {
  const isHigh = bin.fillLevel >= 85;
  const isMedium = bin.fillLevel >= 60 && bin.fillLevel < 85;

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
            {bin.id}
          </span>
          <h4 className="mt-1 text-sm font-bold text-gray-900 leading-snug">
            {bin.location}
          </h4>
        </div>

        <StatusBadge status={bin.status} />
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs font-semibold text-gray-700">
          <span>Fill Level</span>
          <span className={isHigh ? "text-rose-600 font-bold" : isMedium ? "text-amber-600" : "text-emerald-600"}>
            {bin.fillLevel}%
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
          <div
            className={`h-full transition-all duration-500 ${
              isHigh ? "bg-rose-500" : isMedium ? "bg-amber-500" : "bg-emerald-500"
            }`}
            style={{ width: `${bin.fillLevel}%` }}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 border-t border-gray-100 pt-4 text-[11px] text-gray-500">
        <div className="flex items-center gap-1.5">
          <Recycle size={14} className="text-emerald-600" />
          <span className="truncate">{bin.category}</span>
        </div>

        <div className="flex items-center gap-1.5 justify-end">
          <Battery size={14} className="text-gray-400" />
          <span>{bin.battery}% Battery</span>
        </div>
      </div>

      {onCollect && (
        <button
          onClick={() => onCollect(bin.id)}
          disabled={bin.status === "Normal"}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition ${
            bin.status === "Normal"
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
          }`}
        >
          {bin.status === "Normal" ? (
            <>
              <CheckCircle2 size={15} /> Empty
            </>
          ) : (
            <>
              <AlertTriangle size={15} /> Dispatch Pickup
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default BinCard;
