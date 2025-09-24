import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@iconify/react";

interface Transaction {
  id: string;
  amount: number;
  category: string;
  description: string;
  type: 'income' | 'expense';
  date: string;
}

const categories = [
  { name: 'Groceries', icon: 'solar:cart-large-4-bold-duotone', color: 'bg-success/10 text-success border-success/20' },
  { name: 'Transport', icon: 'solar:tram-bold-duotone', color: 'bg-blue-500/10 text-blue-600 border-blue-500/20' },
  { name: 'Rent/Housing', icon: 'solar:home-2-bold-duotone', color: 'bg-purple-500/10 text-purple-600 border-purple-500/20' },
  { name: 'Education', icon: 'solar:diploma-bold-duotone', color: 'bg-yellow-500/10 text-yellow-600 border-yellow-500/20' },
  { name: 'Entertainment', icon: 'solar:music-notes-bold-duotone', color: 'bg-pink-500/10 text-pink-600 border-pink-500/20' },
  { name: 'Utilities', icon: 'solar:lightbulb-bolt-bold-duotone', color: 'bg-orange-500/10 text-orange-600 border-orange-500/20' },
];

const BudgetTracker = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: '1',
      amount: 45,
      category: 'Groceries',
      description: 'Weekly shopping',
      type: 'expense',
      date: new Date().toISOString().split('T')[0]
    },
    {
      id: '2',
      amount: 850,
      category: 'Salary',
      description: 'Monthly salary',
      type: 'income',
      date: new Date().toISOString().split('T')[0]
    }
  ]);

  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    description: '',
    type: 'expense' as 'income' | 'expense'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.category || !formData.description) return;

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      amount: parseFloat(formData.amount),
      category: formData.category,
      description: formData.description,
      type: formData.type,
      date: new Date().toISOString().split('T')[0]
    };

    setTransactions([newTransaction, ...transactions]);
    setFormData({ amount: '', category: '', description: '', type: 'expense' });
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

  const getCategoryIcon = (category: string) => {
    const cat = categories.find(c => c.name === category);
    return cat ? cat.icon : 'solar:cart-large-4-bold-duotone';
  };

  const getCategoryColor = (category: string) => {
    const cat = categories.find(c => c.name === category);
    return cat ? cat.color : 'bg-muted/10 text-muted-foreground border-muted/20';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 bg-primary/10 rounded-2xl">
            <Icon icon="solar:wallet-money-bold-duotone" className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-primary">Budget Tracker</h2>
        </div>
        <p className="text-muted-foreground text-lg">Track your income and expenses to stay on budget</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-success via-success to-success/90 text-white border-0 shadow-xl hover:scale-105 transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-base">
              <div className="p-2 bg-white/20 rounded-xl">
                <Icon icon="solar:graph-up-bold-duotone" className="w-5 h-5" />
              </div>
              Total Income
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${totalIncome.toLocaleString()}</div>
            <p className="text-sm opacity-90 mt-1">This month</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-warning via-warning to-warning/90 text-white border-0 shadow-xl hover:scale-105 transition-all duration-300">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-base">
              <div className="p-2 bg-white/20 rounded-xl">
                <Icon icon="solar:card-send-bold-duotone" className="w-5 h-5" />
              </div>
              Total Expenses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${totalExpenses.toLocaleString()}</div>
            <p className="text-sm opacity-90 mt-1">This month</p>
          </CardContent>
        </Card>

        <Card className={`${totalIncome - totalExpenses >= 0 ? 'bg-gradient-to-br from-primary via-primary-light to-accent' : 'bg-gradient-to-br from-destructive via-destructive to-destructive/90'} text-white border-0 shadow-xl hover:scale-105 transition-all duration-300`}>
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-base">
              <div className="p-2 bg-white/20 rounded-xl">
                <Icon icon="solar:wallet-2-bold-duotone" className="w-5 h-5" />
              </div>
              Net Balance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${(totalIncome - totalExpenses).toLocaleString()}</div>
            <p className="text-sm opacity-90 mt-1">Available to save</p>
          </CardContent>
        </Card>
      </div>

      {/* Add Transaction Form */}
      <Card className="bg-gradient-to-br from-card to-card/50 border-2 border-primary/10 shadow-xl">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Icon icon="solar:document-add-bold-duotone" className="w-6 h-6 text-primary" />
            </div>
            Add New Transaction
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select value={formData.type} onValueChange={(value: 'income' | 'expense') => setFormData({...formData, type: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="income">Income</SelectItem>
                    <SelectItem value="expense">Expense</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Amount ($)</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {formData.type === 'expense' ? (
                    categories.map((cat) => (
                      <SelectItem key={cat.name} value={cat.name}>
                        {cat.name}
                      </SelectItem>
                    ))
                  ) : (
                    <>
                      <SelectItem value="Salary">Salary</SelectItem>
                      <SelectItem value="Business">Business</SelectItem>
                      <SelectItem value="Investment">Investment</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Enter transaction description"
              />
            </div>

            <Button type="submit" className="w-full bg-gradient-to-r from-primary via-primary-light to-accent hover:from-primary-dark hover:to-primary text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <Icon icon="solar:add-circle-bold-duotone" className="w-5 h-5 mr-2" />
              Add Transaction
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card className="bg-gradient-to-br from-card to-card/50 border-2 border-primary/10 shadow-xl">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Icon icon="solar:history-3-bold-duotone" className="w-6 h-6 text-primary" />
            </div>
            Recent Transactions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {transactions.map((transaction) => {
              const iconName = getCategoryIcon(transaction.category);
              return (
                <div key={transaction.id} className="flex items-center justify-between p-4 rounded-2xl border-2 bg-card hover:shadow-lg hover:scale-[1.02] transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${getCategoryColor(transaction.category)}`}>
                      <Icon icon={iconName} className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-lg">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">{transaction.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold text-xl ${transaction.type === 'income' ? 'text-success' : 'text-warning'}`}>
                      {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString()}
                    </p>
                    <p className="text-sm text-muted-foreground">{transaction.date}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BudgetTracker;