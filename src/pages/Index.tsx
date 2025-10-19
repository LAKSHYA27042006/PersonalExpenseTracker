import { useState, useEffect } from "react";
import { ExpenseForm, Expense } from "@/components/ExpenseForm";
import { ExpenseList } from "@/components/ExpenseList";
import { ExpenseCharts } from "@/components/ExpenseCharts";
import { StatsCards } from "@/components/StatsCards";
import { Wallet } from "lucide-react";
import { toast } from "sonner";

const Index = () => {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const handleAddExpense = (expense: Omit<Expense, "id">) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
    };
    setExpenses([...expenses, newExpense]);
    toast.success("Expense added successfully!", {
      description: `$${expense.amount.toFixed(2)} in ${expense.category}`,
    });
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter((e) => e.id !== id));
    toast.success("Expense deleted");
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background mesh */}
      <div className="fixed inset-0 bg-gradient-mesh opacity-50 pointer-events-none" />
      
      {/* Header */}
      <div className="relative bg-gradient-hero text-white py-16 px-4 shadow-strong animate-gradient">
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="flex items-center gap-3 mb-3 animate-float">
            <Wallet className="w-12 h-12 drop-shadow-lg" />
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">Expense Tracker</h1>
          </div>
          <p className="text-xl opacity-95 ml-15 font-light">Track, analyze, and manage your expenses with beautiful insights 💰✨</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto max-w-7xl px-4 py-8 space-y-8 relative z-10">
        {/* Stats Cards */}
        <StatsCards expenses={expenses} />

        {/* Add Expense Form */}
        <ExpenseForm onAddExpense={handleAddExpense} />

        {/* Charts */}
        {expenses.length > 0 && <ExpenseCharts expenses={expenses} />}

        {/* Expense List */}
        <ExpenseList expenses={expenses} onDeleteExpense={handleDeleteExpense} />
      </div>

      {/* Footer */}
      <div className="relative bg-card/50 backdrop-blur-sm border-t border-border/50 py-8 mt-12">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <p className="text-muted-foreground text-sm mb-2">
            Built with <span className="text-primary font-semibold">React</span> & <span className="text-secondary font-semibold">Recharts</span>
          </p>
          <p className="text-xs text-muted-foreground/70">🔒 Your data is stored locally in your browser</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
