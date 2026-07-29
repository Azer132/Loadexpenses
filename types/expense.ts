export interface Expense {
  id: string;
  amount: number;
  category: string;
  note: string;
  date: Date;
}

export interface Category {
  id: string;
  label: string;
  color: string;
  dot: string;
}

export const CATEGORIES: Category[] = [
  { id: "food", label: "Food", color: "#0d9488", dot: "bg-teal-600" },
  { id: "transport", label: "Transport", color: "#6366f1", dot: "bg-indigo-500" },
  { id: "entertainment", label: "Entertainment", color: "#f59e0b", dot: "bg-amber-500" },
  { id: "other", label: "Other", color: "#94a3b8", dot: "bg-slate-400" },
];

export const CATEGORY_MAP: Record<string, Category> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
);