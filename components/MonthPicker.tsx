import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props {
  month: { year: number; month: number };
  onChange: (m: { year: number; month: number }) => void;
}

export function MonthPicker({ month, onChange }: Props) {
  const label = new Date(month.year, month.month, 1).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  function prev() {
    const d = new Date(month.year, month.month - 1, 1);
    onChange({ year: d.getFullYear(), month: d.getMonth() });
  }

  function next() {
    const d = new Date(month.year, month.month + 1, 1);
    onChange({ year: d.getFullYear(), month: d.getMonth() });
  }

  return (
    <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
      <Button variant="ghost" size="icon" onClick={prev} className="h-8 w-8 text-slate-500 hover:text-slate-900">
        <ChevronLeft className="w-4 h-4" />
      </Button>
      <span className="px-3 text-sm font-semibold text-slate-700 min-w-28 text-center font-mono">
        {label}
      </span>
      <Button variant="ghost" size="icon" onClick={next} className="h-8 w-8 text-slate-500 hover:text-slate-900">
        <ChevronRight className="w-4 h-4" />
      </Button>
    </div>
  );
}