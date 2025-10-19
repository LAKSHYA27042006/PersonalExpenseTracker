import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Expense, categories } from "./ExpenseForm";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { useState, useMemo } from "react";
import { TrendingUp, Calendar } from "lucide-react";

interface ExpenseChartsProps {
  expenses: Expense[];
}

const CATEGORY_COLORS: Record<string, string> = {
  food: "hsl(340, 82%, 52%)",
  transport: "hsl(262, 83%, 58%)",
  entertainment: "hsl(31, 100%, 50%)",
  utilities: "hsl(38, 92%, 50%)",
  shopping: "hsl(0, 84%, 60%)",
  healthcare: "hsl(142, 76%, 45%)",
  other: "hsl(215, 20%, 65%)",
};

export const ExpenseCharts = ({ expenses }: ExpenseChartsProps) => {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const [selectedMonth1, setSelectedMonth1] = useState(currentMonth);
  const [selectedMonth2, setSelectedMonth2] = useState("");

  const availableMonths = useMemo(() => {
    const months = new Set(expenses.map((e) => e.date.slice(0, 7)));
    return Array.from(months).sort().reverse();
  }, [expenses]);

  const getCategoryData = (month: string) => {
    const monthExpenses = expenses.filter((e) => e.date.startsWith(month));
    const categoryTotals: Record<string, number> = {};

    monthExpenses.forEach((expense) => {
      categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
    });

    return Object.entries(categoryTotals).map(([category, total]) => ({
      name: categories.find((c) => c.value === category)?.label.split(" ")[1] || category,
      value: parseFloat(total.toFixed(2)),
      color: CATEGORY_COLORS[category],
    }));
  };

  const getComparisonData = () => {
    if (!selectedMonth2) return [];

    const data1 = getCategoryData(selectedMonth1);
    const data2 = getCategoryData(selectedMonth2);

    const allCategories = new Set([...data1.map((d) => d.name), ...data2.map((d) => d.name)]);

    return Array.from(allCategories).map((category) => ({
      category,
      [formatMonthLabel(selectedMonth1)]: data1.find((d) => d.name === category)?.value || 0,
      [formatMonthLabel(selectedMonth2)]: data2.find((d) => d.name === category)?.value || 0,
    }));
  };

  const formatMonthLabel = (monthStr: string) => {
    const date = new Date(monthStr + "-01");
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  };

  const pieData = getCategoryData(selectedMonth1);
  const comparisonData = getComparisonData();

  const totalExpense = pieData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="space-y-6">
      {/* Category Breakdown */}
      <Card className="p-6 shadow-strong backdrop-blur-sm bg-card/80 border-border/50 hover:border-accent/50 transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary animate-float" />
            <h2 className="text-xl font-bold bg-gradient-accent bg-clip-text text-transparent">Expense Breakdown</h2>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="month-select-1" className="text-sm text-muted-foreground">
              Month:
            </Label>
            <Select value={selectedMonth1} onValueChange={setSelectedMonth1}>
              <SelectTrigger id="month-select-1" className="w-[160px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border z-50">
                {availableMonths.map((month) => (
                  <SelectItem key={month} value={month}>
                    {formatMonthLabel(month)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            <div className="bg-gradient-hero text-white p-6 rounded-lg shadow-glow-orange animate-gradient border border-primary/30">
              <p className="text-sm opacity-90 font-semibold">Total Expenses</p>
              <p className="text-4xl font-bold my-2">${totalExpense.toFixed(2)}</p>
              <p className="text-xs opacity-75">{formatMonthLabel(selectedMonth1)}</p>
            </div>

            <div className="space-y-2">
              {pieData.map((item, idx) => (
                <div key={item.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-all duration-300 hover:shadow-card" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm font-medium text-foreground">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">${item.value.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Month Comparison */}
      <Card className="p-6 shadow-strong backdrop-blur-sm bg-card/80 border-border/50 hover:border-success/50 transition-all duration-300">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-secondary animate-float" />
            <h2 className="text-xl font-bold bg-gradient-success bg-clip-text text-transparent">Compare Months</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Label htmlFor="month-select-2" className="text-sm text-muted-foreground">
                Compare with:
              </Label>
              <Select value={selectedMonth2} onValueChange={setSelectedMonth2}>
                <SelectTrigger id="month-select-2" className="w-[160px]">
                  <SelectValue placeholder="Select month" />
                </SelectTrigger>
                <SelectContent className="bg-popover border-border z-50">
                  {availableMonths
                    .filter((m) => m !== selectedMonth1)
                    .map((month) => (
                      <SelectItem key={month} value={month}>
                        {formatMonthLabel(month)}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {selectedMonth2 && comparisonData.length > 0 ? (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={comparisonData}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="category" tick={{ fill: "hsl(var(--foreground))" }} />
              <YAxis tick={{ fill: "hsl(var(--foreground))" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem",
                }}
                formatter={(value) => `$${value}`}
              />
              <Legend />
              <Bar dataKey={formatMonthLabel(selectedMonth1)} fill="hsl(31, 100%, 50%)" radius={[8, 8, 0, 0]} />
              <Bar dataKey={formatMonthLabel(selectedMonth2)} fill="hsl(262, 83%, 58%)" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-[400px] text-muted-foreground">
            <p>Select a second month to compare expenses</p>
          </div>
        )}
      </Card>
    </div>
  );
};
