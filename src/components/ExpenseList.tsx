import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trash2, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Expense } from "./ExpenseForm";
import { categories } from "./ExpenseForm";

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
}

export const ExpenseList = ({ expenses, onDeleteExpense }: ExpenseListProps) => {
  const getCategoryLabel = (value: string) => {
    const category = categories.find((c) => c.value === value);
    return category?.label || value;
  };

  const getCategoryColor = (value: string) => {
    const category = categories.find((c) => c.value === value);
    return category?.color || "bg-muted";
  };

  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <Card className="p-6 shadow-strong backdrop-blur-sm bg-card/80 border-border/50 hover:border-secondary/50 transition-all duration-300">
      <h2 className="text-xl font-bold mb-4 bg-gradient-secondary bg-clip-text text-transparent">Recent Expenses</h2>
      <div className="space-y-3 max-h-[400px] overflow-y-auto">
        {sortedExpenses.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">No expenses yet. Add your first expense above!</p>
        ) : (
          sortedExpenses.map((expense) => (
            <div
              key={expense.id}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-gradient-card hover:border hover:border-primary/30 transition-all duration-300 group hover:shadow-card"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Badge className={`${getCategoryColor(expense.category)} text-white border-0`}>
                    {getCategoryLabel(expense.category)}
                  </Badge>
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(expense.date).toLocaleDateString()}
                  </span>
                </div>
                {expense.description && (
                  <p className="text-sm text-foreground/80">{expense.description}</p>
                )}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold bg-gradient-accent bg-clip-text text-transparent">
                  ${expense.amount.toFixed(2)}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDeleteExpense(expense.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
};
