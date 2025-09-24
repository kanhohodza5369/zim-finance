import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@iconify/react";

interface SavingsGoal {
  id: string;
  title: string;
  target: number;
  current: number;
  category: string;
  deadline: string;
  icon: string;
}

const goalIcons = {
  phone: 'solar:phone-bold-duotone',
  education: 'solar:diploma-bold-duotone',
  car: 'solar:tram-bold-duotone',
  house: 'solar:home-2-bold-duotone',
  travel: 'solar:airplane-bold-duotone',
  emergency: 'solar:shield-cross-bold-duotone',
  other: 'solar:target-bold-duotone'
};

const SavingsGoals = () => {
  const [goals, setGoals] = useState<SavingsGoal[]>([
    {
      id: '1',
      title: 'Emergency Fund',
      target: 3000,
      current: 1200,
      category: 'emergency',
      deadline: '2024-12-31',
      icon: 'emergency'
    },
    {
      id: '2',
      title: 'New Smartphone',
      target: 800,
      current: 320,
      deadline: '2024-08-15',
      category: 'phone',
      icon: 'phone'
    },
    {
      id: '3',
      title: 'University Fees',
      target: 2500,
      current: 750,
      deadline: '2025-01-15',
      category: 'education',
      icon: 'education'
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    target: '',
    deadline: '',
    category: 'other'
  });

  const [addMoneyForm, setAddMoneyForm] = useState({
    goalId: '',
    amount: '',
    show: false
  });

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.target || !formData.deadline) return;

    const newGoal: SavingsGoal = {
      id: Date.now().toString(),
      title: formData.title,
      target: parseFloat(formData.target),
      current: 0,
      category: formData.category,
      deadline: formData.deadline,
      icon: formData.category
    };

    setGoals([...goals, newGoal]);
    setFormData({ title: '', target: '', deadline: '', category: 'other' });
    setShowForm(false);
  };

  const handleAddMoney = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addMoneyForm.amount || !addMoneyForm.goalId) return;

    setGoals(goals.map(goal => 
      goal.id === addMoneyForm.goalId 
        ? { ...goal, current: Math.min(goal.current + parseFloat(addMoneyForm.amount), goal.target) }
        : goal
    ));

    setAddMoneyForm({ goalId: '', amount: '', show: false });
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 100) return 'bg-success';
    if (progress >= 75) return 'bg-primary';
    if (progress >= 50) return 'bg-accent';
    return 'bg-warning';
  };

  const getDaysUntilDeadline = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 bg-primary/10 rounded-2xl">
            <Icon icon="solar:target-bold-duotone" className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-3xl font-bold text-primary">Savings Goals</h2>
        </div>
        <p className="text-muted-foreground text-lg">Set targets and track your progress towards financial goals</p>
      </div>

      {/* Goals Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {goals.map((goal) => {
          const progress = (goal.current / goal.target) * 100;
          const iconName = goalIcons[goal.icon as keyof typeof goalIcons] || goalIcons.other;
          const daysLeft = getDaysUntilDeadline(goal.deadline);
          
          return (
            <Card key={goal.id} className="hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-card to-card/80 border-2 border-primary/10">
              <CardHeader className="pb-6">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl">
                      <Icon icon={iconName} className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{goal.title}</h3>
                      <p className="text-sm text-muted-foreground font-normal">Financial goal</p>
                    </div>
                  </CardTitle>
                  <Badge variant={daysLeft > 30 ? "secondary" : daysLeft > 0 ? "default" : "destructive"} className="text-xs px-3 py-1">
                    {daysLeft > 0 ? `${daysLeft} days left` : 'Overdue'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Progress</span>
                  <span className="font-semibold">${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}</span>
                </div>
                
                <Progress 
                  value={progress} 
                  className={`h-3 ${getProgressColor(progress)}`}
                />
                
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-primary">{progress.toFixed(1)}% complete</span>
                  <span className="text-sm text-muted-foreground">${(goal.target - goal.current).toLocaleString()} to go</span>
                </div>

                {progress < 100 && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full border-2 border-primary/20 hover:bg-primary/10 hover:border-primary/40 transition-all duration-300"
                    onClick={() => setAddMoneyForm({ ...addMoneyForm, goalId: goal.id, show: true })}
                  >
                    <Icon icon="solar:add-circle-bold-duotone" className="w-4 h-4 mr-2" />
                    Add Money
                  </Button>
                )}

                {progress >= 100 && (
                  <div className="text-center p-3 bg-success/10 rounded-lg">
                    <p className="text-success font-semibold">🎉 Goal Achieved!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}

        {/* Add New Goal Card */}
        <Card className="border-dashed border-4 border-primary/30 hover:border-primary/60 transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-xl bg-gradient-to-br from-primary/5 to-accent/5" onClick={() => setShowForm(true)}>
          <CardContent className="flex flex-col items-center justify-center h-64 text-center">
            <div className="p-6 rounded-3xl bg-primary/10 mb-6 hover:bg-primary/20 transition-colors duration-300">
              <Icon icon="solar:add-circle-bold-duotone" className="w-12 h-12 text-primary" />
            </div>
            <h3 className="font-bold text-xl mb-3">Create New Goal</h3>
            <p className="text-muted-foreground">Set a new savings target to work towards</p>
          </CardContent>
        </Card>
      </div>

      {/* Add Money Modal */}
      {addMoneyForm.show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Add Money to Goal</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddMoney} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Amount ($)</Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    value={addMoneyForm.amount}
                    onChange={(e) => setAddMoneyForm({...addMoneyForm, amount: e.target.value})}
                    placeholder="0.00"
                  />
                </div>
                <div className="flex gap-2">
                  <Button type="submit" className="flex-1 bg-gradient-to-r from-primary to-primary-light">
                    Add Money
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setAddMoneyForm({ goalId: '', amount: '', show: false })}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Create Goal Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Create New Savings Goal</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateGoal} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="goalTitle">Goal Title</Label>
                  <Input
                    id="goalTitle"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    placeholder="e.g., Emergency Fund"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="targetAmount">Target Amount ($)</Label>
                    <Input
                      id="targetAmount"
                      type="number"
                      step="0.01"
                      value={formData.target}
                      onChange={(e) => setFormData({...formData, target: e.target.value})}
                      placeholder="0.00"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="deadline">Deadline</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={formData.deadline}
                      onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="flex-1 bg-gradient-to-r from-primary to-primary-light">
                    Create Goal
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default SavingsGoals;