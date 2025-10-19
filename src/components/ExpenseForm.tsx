import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { PlusCircle } from "lucide-react";

export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface ExpenseFormProps {
  onAddExpense: (expense: Omit<Expense, "id">) => void;
}

const categories = [
  { value: "food", label: "🍔 Food & Dining", color: "bg-gradient-accent" },
  { value: "transport", label: "🚗 Transport", color: "bg-gradient-secondary" },
  { value: "entertainment", label: "🎮 Entertainment", color: "bg-gradient-primary" },
  { value: "utilities", label: "💡 Utilities", color: "bg-warning" },
  { value: "shopping", label: "🛍️ Shopping", color: "bg-destructive" },
  { value: "healthcare", label: "🏥 Healthcare", color: "bg-gradient-success" },
  { value: "other", label: "📦 Other", color: "bg-muted" },
];

export const ExpenseForm = ({ onAddExpense }: ExpenseFormProps) => {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !category) return;

    onAddExpense({
      amount: parseFloat(amount),
      category,
      description,
      date,
    });

    setAmount("");
    setCategory("");
    setDescription("");
    setDate(new Date().toISOString().split("T")[0]);
  };

  return (
    <Card className="p-6 shadow-strong backdrop-blur-sm bg-card/80 border-border/50 hover:border-primary/50 transition-all duration-300">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <PlusCircle className="w-5 h-5 text-primary animate-pulse-glow" />
          <h2 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">Add New Expense</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="amount">Amount ($)</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              className="text-lg font-semibold"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory} required>
              <SelectTrigger id="category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border z-50">
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              type="text"
              placeholder="Brief description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <Button type="submit" className="w-full bg-gradient-primary hover:shadow-glow-orange text-primary-foreground font-bold transition-all duration-300 hover:scale-105">
          <PlusCircle className="w-4 h-4 mr-2" />
          Add Expense
        </Button>
      </form>
    </Card>
  );
};

export { categories };
