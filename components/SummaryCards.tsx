import { Category } from "@/types/expense";
import { formatCurrency } from "@/utils/format";
import { Wallet, TrendingUp, Receipt } from "lucide-react";

interface Props {
  total: number;
  byCategory: (Category & { value: number })[];
  count: number;
}

export function SummaryCards({ total, byCategory, count }: Props) {
  const topCategory = byCategory.length > 0
    ? byCategory.reduce((a, b) => (a.value > b.value ? a : b))
    : null;

  const cards = [
    {
      label: "Total Spent",
      value: formatCurrency(total),
      icon: Wallet,
      tint: "bg-teal-50 text-teal-700 border-teal-100",
    },
    {
      label: "Top Category",
      value: topCategory ? topCategory.label : "—",
      sub: topCategory ? formatCurrency(topCategory.value) : "No data",
      icon: TrendingUp,
      tint: "bg-indigo-50 text-indigo-700 border-indigo-100",
    },
    {
      label: "Transactions",
      value: String(count),
      icon: Receipt,
      tint: "bg-amber-50 text-amber-700 border-amber-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.label}
            className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 flex items-center gap-4"
          >
            <div className={`p-3 rounded-xl border ${c.tint}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                {c.label}
              </p>
              <p className="font-mono text-2xl font-bold text-slate-900 leading-tight">
                {c.value}
              </p>
              {c.sub && <p className="text-xs text-slate-500 mt-0.5">{c.sub}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}