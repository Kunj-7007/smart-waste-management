import { Recycle } from "lucide-react";

const Loading = ({ text = "Loading data..." }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center">
      <div className="flex h-14 w-14 animate-spin items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
        <Recycle size={30} />
      </div>
      <p className="mt-4 text-xs font-semibold text-gray-500">{text}</p>
    </div>
  );
};

export default Loading;
