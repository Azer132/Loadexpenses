import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { Category } from "@/types/expense";
import { formatCurrency } from "@/utils/format";

interface Props {
  byCategory: (Category & { value: number })[];
  byDay: { day: number; amount: number }[];
  total: number;
}

export function Charts({ byCategory, byDay, total }: Props) {
  const maxDay = Math.max(...byDay.map((d) => d.amount), 1);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      {/* Pie chart */}
      <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <h2 className="font-serif text-xl font-bold text-slate-900 mb-1">By Category</h2>
        <p className="text-sm text-slate-500 mb-4">Distribution of spending</p>

        {byCategory.length === 0 ? (
          <div className="flex items-center justify-center h-48 text-slate-400 text-sm">
            No data for this month
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <div className="relative w-48 h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={byCategory}
                    dataKey="value"
                    nameKey="label"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={88}
                    paddingAngle={2}
                    stroke="none"
                  >
                    {byCategory.map((c) => (
                      <Cell key={c.id} fill={c.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(v: number) => formatCurrency(v)}
                    contentStyle={{
                      borderRadius: "0.5rem",
                      border: "1px solid #e2e8f0",
                      fontSize: "0.8125rem",
                      boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  Total
                </span>
                <span className="font-mono text-lg font-bold text-slate-900">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>

            <div className="w-full space-y-2">
              {byCategory.map((c) => {
                const pct = total > 0 ? (c.value / total) * 100 : 0;
                return (
                  <div key={c.id} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-slate-600">
                      <span className={`w-2.5 h-2.5 rounded-full ${c.dot}`} />
                      {c.label}
                    </span>
                    <span className="flex items-baseline gap-2">
                      <span className="font-mono text-slate-900 font-medium">
                        {formatCurrency(c.value)}
                      </span>
                      <span className="text-xs text-slate-400 w-10 text-right">
                        {pct.toFixed(0)}%
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bar chart */}
      <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl shadow-sm p-6">
        <h2 className="font-serif text-xl font-bold text-slate-900 mb-1">Daily Activity</h2>
        <p className="text-sm text-slate-500 mb-4">Spending over the month</p>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={byDay} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                tickLine={false}
                axisLine={{ stroke: "#e2e8f0" }}
                interval={3}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#94a3b8" }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `$${v}`}
              />
              <Tooltip
                formatter={(v: number) => formatCurrency(v)}
                labelFormatter={(l) => `Day ${l}`}
                contentStyle={{
                  borderRadius: "0.5rem",
                  border: "1px solid #e2e8f0",
                  fontSize: "0.8125rem",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                }}
                cursor={{ fill: "#f8fafc" }}
              />
              <Bar dataKey="amount" fill="#0d9488" radius={[3, 3, 0, 0]} maxBarSize={28} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between text-sm">
          <span className="text-slate-500">
            Peak day:{" "}
            <span className="font-mono font-medium text-slate-700">
              {formatCurrency(maxDay)}
            </span>
          </span>
          <span className="text-slate-500">
            Daily avg:{" "}
            <span className="font-mono font-medium text-slate-700">
              {formatCurrency(total / byDay.length || 0)}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}