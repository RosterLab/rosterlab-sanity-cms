import { HiCheck, HiMinus } from "react-icons/hi";

export default function PlanFeatureValue({
  value,
}: {
  value: string | boolean;
}) {
  if (typeof value === "string") {
    return <span className="text-xs sm:text-sm text-gray-600">{value}</span>;
  }

  const Icon = value ? HiCheck : HiMinus;
  return (
    <span className="inline-flex flex-col items-center gap-1 text-xs text-gray-600">
      <Icon
        aria-hidden="true"
        className={`mx-auto h-5 w-5 sm:h-6 sm:w-6 ${value ? "text-green-500" : "text-gray-300"}`}
      />
      <span>{value ? "Included" : "Not included"}</span>
    </span>
  );
}
