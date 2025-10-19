import { Card } from "@/components/ui/card";
import { Expense } from "./ExpenseForm";
import { DollarSign, TrendingUp, CreditCard, Calendar } from "lucide-react";

interface StatsCardsProps {
  expenses: Expense[];
}

export const StatsCards = ({ expenses }: StatsCardsProps) => {
  const currentMonth = new Date().toISOString().slice(0, 7);
  const currentMonthExpenses = expenses.filter((e) => e.date.startsWith(currentMonth));
  
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const monthlyExpenses = currentMonthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const averageExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0;
  
  const uniqueMonths = new Set(expenses.map((e) => e.date.slice(0, 7))).size;

  const stats = [
    {
      title: "💰 Total Expenses",
      value: `$${totalExpenses.toFixed(2)}`,
      icon: DollarSign,
      gradient: "bg-gradient-primary",
      description: "All time",
    },
    {
      title: "📅 This Month",
      value: `$${monthlyExpenses.toFixed(2)}`,
      icon: Calendar,
      gradient: "bg-gradient-accent",
      description: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
    },
    {
      title: "📊 Average Expense",
      value: `$${averageExpense.toFixed(2)}`,
      icon: TrendingUp,
      gradient: "bg-gradient-success",
      description: `Per transaction`,
    },
    {
      title: "💳 Total Transactions",
      value: expenses.length.toString(),
      icon: CreditCard,
      gradient: "bg-secondary",
      description: `Across ${uniqueMonths} month${uniqueMonths !== 1 ? "s" : ""}`,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className={`${stat.gradient} text-white p-6 shadow-strong border border-white/10 hover:scale-105 hover:shadow-glow-orange transition-all duration-300`}
        >
          <div className="flex items-start justify-between mb-2">
            <stat.icon className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-sm opacity-90 mb-1">{stat.title}</p>
          <p className="text-3xl font-bold mb-1">{stat.value}</p>
          <p className="text-xs opacity-75">{stat.description}</p>
        </Card>
      ))}
    </div>
  );
};
