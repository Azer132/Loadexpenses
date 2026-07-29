import { useMemo, useState } from "react";
import { ExpenseForm } from "@/components/ExpenseForm";
import { ExpenseTable } from "@/components/ExpenseTable";
import { Charts } from "@/components/Charts";
import { SummaryCards } from "@/components/SummaryCards";
import { MonthPicker } from "@/components/MonthPicker";
import { Expense, CATEGORIES } from "@/types/expense";
import { formatCurrency } from "@/utils/format";

const STORAGE_KEY = "ledger-expenses-v1";

const seedExpenses: Expense[] = [
  { id: "s1", amount: 42.5, category: "food", note: "Farmers market", date: new Date(2025, 4, 3) },
  { id: "s2", amount: 18.0, category: "transport", note: "Metro card refill", date: new Date(2025, 4, 5) },
  { id: "s3", amount: 32.99, category: "entertainment", note: "Indie cinema", date: new Date(2025, 4, 7) },
  { id: "s4", amount: 67.2, category: "food", note: "Dinner with friends", date: new Date(2025, 4, 9) },
  { id: "s5", amount: 12.5, category: "transport", note: "Rideshare", date: new Date(2025, 4, 11) },
  { id: "s6", amount: 15.99, category: "entertainment", note: "Streaming service", date: new Date(2025, 4, 12) },
  { id: "s7", amount: 8.75, category: "food", note: "Coffee & pastry", date: new Date(2025, 4, 14) },
  { id: "s8", amount: 54.0, category: "other", note: "Pharmacy", date: new Date(2025, 4, 15) },
  { id: "s9", amount: 24.0, category: "food", note: "Lunch", date: new Date(2025, 4, 16) },
  { id: "s10", amount: 45.0, category: "transport", note: "Gas", date: new Date(2025, 4, 18) },
];

function loadExpenses(): Expense[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw).map((e: Expense) => ({ ...e, date: new Date(e.date) }));
  } catch {}
  return seedExpenses;
}

export default function App() {
  const [expenses, setExpenses] = useState<Expense[]>(loadExpenses);
  const [month, setMonth] = useState(() => {
    const n = new Date();
    return { year: n.getFullYear(), month: n.getMonth() };
  });

  const monthExpenses = useMemo(
    () =>
      expenses
        .filter((e) => e.date.getFullYear() === month.year && e.date.getMonth() === month.month)
        .sort((a, b) => b.date.getTime() - a.date.getTime()),
    [expenses, month]
  );

  const total = useMemo(() => monthExpenses.reduce((s, e) => s + e.amount, 0), [monthExpenses]);

  const byCategory = useMemo(() => {
    const map: Record<string, number> = {};
    for (const e of monthExpenses) map[e.category] = (map[e.category] ?? 0) + e.amount;
    return CATEGORIES.map((c) => ({ ...c, value: map[c.id] ?? 0 })).filter((c) => c.value > 0);
  }, [monthExpenses]);

  const byDay = useMemo(() => {
    const daysInMonth = new Date(month.year, month.month + 1, 0).getDate();
    const arr = Array.from({ length: daysInMonth }, (_, i) => ({ day: i + 1, amount: 0 }));
    for (const e of monthExpenses) {
      const d = e.date.getDate() - 1;
      arr[d].amount += e.amount;
    }
    return arr;
  }, [monthExpenses, month]);

  function addExpense(e: Omit<Expense, "id">) {
    const next = [...expenses, { ...e, id: crypto.randomUUID() }];
    setExpenses(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  function deleteExpense(id: string) {
    const next = expenses.filter((e) => e.id !== id);
    setExpenses(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  const monthLabel = new Date(month.year, month.month, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <header className="border-b border-slate-300 bg-slate-50/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="font-serif text-3xl font-bold text-slate-900 tracking-tight leading-none">
              The Ledger
            </h1>
            <p className="text-sm text-slate-500 mt-1.5 tracking-wide">
              Personal expense tracking · {monthLabel}
            </p>
          </div>
          <MonthPicker month={month} onChange={setMonth} />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <SummaryCards total={total} byCategory={byCategory} count={monthExpenses.length} />

        <Charts byCategory={byCategory} byDay={byDay} total={total} />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2">
            <ExpenseForm onAdd={addExpense} />
          </div>
          <div className="lg:col-span-3">
            <ExpenseTable expenses={monthExpenses} onDelete={deleteExpense} total={total} />
          </div>
        </div>

        <footer className="text-center text-xs text-slate-400 pt-4 pb-2 tracking-wide">
          {formatCurrency(total)} spent across {monthExpenses.length} entries · Stored locally in your browser
        </footer>
      </main>
    </div>
  );
}