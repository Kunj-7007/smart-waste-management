const StatusBadge = ({ status }) => {
  const getBadgeStyle = (str) => {
    const s = String(str).toLowerCase();
    if (s.includes("active") || s.includes("normal") || s.includes("completed") || s.includes("sorted") || s.includes("optimal") || s.includes("successful")) {
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }
    if (s.includes("warning") || s.includes("medium") || s.includes("pending") || s.includes("in-transit")) {
      return "bg-amber-50 text-amber-700 border-amber-200";
    }
    if (s.includes("full") || s.includes("high") || s.includes("critical") || s.includes("inactive") || s.includes("alert")) {
      return "bg-rose-50 text-rose-700 border-rose-200";
    }
    return "bg-gray-50 text-gray-700 border-gray-200";
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide transition ${getBadgeStyle(
        status
      )}`}
    >
      <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
};

export default StatusBadge;
