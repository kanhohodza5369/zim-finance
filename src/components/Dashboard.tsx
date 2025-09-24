import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Icon } from "@iconify/react";

interface DashboardProps {
  totalBalance?: number;
  monthlyIncome?: number;
  monthlyExpenses?: number;
  savingsGoalProgress?: number;
  savingsGoalTarget?: number;
}

const Dashboard = ({
  totalBalance = 2540,
  monthlyIncome = 850,
  monthlyExpenses = 620,
  savingsGoalProgress = 1200,
  savingsGoalTarget = 3000
}: DashboardProps) => {
  const savingsRate = ((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100;
  const goalProgress = (savingsGoalProgress / savingsGoalTarget) * 100;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="text-center py-12 bg-gradient-to-br from-primary via-primary-light to-accent rounded-3xl text-white shadow-2xl shadow-primary/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5 rounded-3xl"></div>
        <div className="relative z-10">
          <Icon icon="solar:confetti-bold-duotone" className="w-16 h-16 mx-auto mb-4 text-yellow-300" />
          <h1 className="text-4xl font-bold mb-3">Welcome to ZimFinance</h1>
          <p className="text-xl opacity-90 max-w-md mx-auto">Your smart financial companion for Zimbabwe</p>
        </div>
      </div>

      {/* Balance Overview */}
      <Card className="bg-gradient-to-br from-primary via-primary-light to-accent text-white border-0 shadow-2xl shadow-primary/25 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
        <CardHeader className="pb-4 relative z-10">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-2 bg-white/20 rounded-xl">
              <Icon icon="solar:wallet-money-bold-duotone" className="w-6 h-6" />
            </div>
            Total Balance
          </CardTitle>
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="text-4xl font-bold mb-2">${totalBalance.toLocaleString()}</div>
          <p className="text-sm opacity-90">Available across all accounts</p>
        </CardContent>
      </Card>

      {/* Key Metrics Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-success/5 to-success/10 border-success/20">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="p-2 bg-success/10 rounded-xl">
                <Icon icon="solar:graph-up-bold-duotone" className="w-5 h-5 text-success" />
              </div>
              Monthly Income
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">${monthlyIncome}</div>
            <p className="text-xs text-success/70 mt-1">+12% from last month</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-warning/5 to-warning/10 border-warning/20">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="p-2 bg-warning/10 rounded-xl">
                <Icon icon="solar:card-send-bold-duotone" className="w-5 h-5 text-warning" />
              </div>
              Monthly Expenses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-warning">${monthlyExpenses}</div>
            <p className="text-xs text-warning/70 mt-1">-5% from last month</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Icon icon="solar:piggy-bank-bold-duotone" className="w-5 h-5 text-primary" />
              </div>
              Savings Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-primary">{savingsRate.toFixed(1)}%</div>
            <p className="text-xs text-primary/70 mt-1">Excellent progress!</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-xl hover:scale-105 transition-all duration-300 bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-3 text-sm text-muted-foreground">
              <div className="p-2 bg-accent/10 rounded-xl">
                <Icon icon="solar:fire-bold-duotone" className="w-5 h-5 text-accent" />
              </div>
              Learning Streak
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-accent">7 days</div>
            <p className="text-xs text-accent/70 mt-1">Keep it up! 🔥</p>
          </CardContent>
        </Card>
      </div>

      {/* Savings Goal Progress */}
      <Card className="bg-gradient-to-br from-card to-card/50 border-2 border-primary/10 shadow-xl">
        <CardHeader className="pb-6">
          <CardTitle className="flex items-center gap-3 text-xl">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Icon icon="solar:target-bold-duotone" className="w-6 h-6 text-primary" />
            </div>
            Current Savings Goal
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-semibold text-lg">Emergency Fund</h3>
              <p className="text-sm text-muted-foreground">Your financial safety net</p>
            </div>
            <div className="text-right">
              <div className="font-bold text-2xl">${savingsGoalProgress} / ${savingsGoalTarget}</div>
              <p className="text-sm text-muted-foreground">Total saved</p>
            </div>
          </div>
          <div className="relative">
            <Progress value={goalProgress} className="h-4 rounded-full" />
            <div className="absolute -top-8 left-0 right-0 flex justify-between text-xs text-muted-foreground">
              <span>$0</span>
              <span>${savingsGoalTarget}</span>
            </div>
          </div>
          <div className="flex justify-between items-center bg-primary/5 rounded-xl p-4">
            <div className="flex items-center gap-2">
              <Icon icon="solar:chart-2-bold-duotone" className="w-5 h-5 text-primary" />
              <span className="font-medium text-primary">{goalProgress.toFixed(1)}% complete</span>
            </div>
            <span className="font-semibold">${(savingsGoalTarget - savingsGoalProgress).toLocaleString()} to go</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;