import { Expense, CATEGORY_MAP } from "@/types/expense";
import { formatCurrency, formatDate } from "@/utils/format";
import { Trash2 } from "lucide-react";

interface Props {
  expenses: Expense[];
  onDelete: (id: string) => void;
  total: number;
}

export function ExpenseTable({ expenses, onDelete, total }: Props) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden h-full flex flex-col">
      <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
        <div>
          <h2 className="font-serif text-xl font-bold text-slate-900">Transactions</h2>
          <p className="text-sm text-slate-500">{expenses.length} entries this month</p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Total</p>
          <p className="font-mono text-lg font-bold text-slate-900">{formatCurrency(total)}</p>
        </div>
      </div>

      <div className="overflow-auto flex-1 max-h-96">
        {expenses.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <p className="font-serif text-lg">No entries yet</p>
            <p className="text-sm mt-1">Add your first expense to begin tracking.</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0">
              <tr className="text-left text-xs uppercase tracking-wider text-slate-500 font-semibold">
                <th className="px-6 py-2.5">Date</th>
                <th className="px-6 py-2.5">Category</th>
                <th className="px-6 py-2.5">Note</th>
                <th className="px-6 py-2.5 text-right">Amount</th>
                <th className="px-6 py-2.5 w-8"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {expenses.map((e) => {
                const cat = CATEGORY_MAP[e.category];
                return (
                  <tr key={e.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-3 text-slate-600 whitespace-nowrap">
                      {formatDate(e.date)}
                    </td>
                    <td className="px-6 py-3">
                      <span className="inline-flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${cat?.dot ?? "bg-slate-400"}`} />
                        <span className="text-slate-700">{cat?.label ?? e.category}</span>
                      </span>
                    </td>
                    <td className="px-6 py-3 text-slate-500 max-w-48 truncate">
                      {e.note || <span className="text-slate-300 italic">—</span>}
                    </td>
                    <td className="px-6 py-3 text-right font-mono font-medium text-slate-900 whitespace-nowrap">
                      {formatCurrency(e.amount)}
                    </td>
                    <td className="px-6 py-3">
                      <button
                        onClick={() => onDelete(e.id)}
                        className="text-slate-300 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100"
                        aria-label="Delete expense"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}