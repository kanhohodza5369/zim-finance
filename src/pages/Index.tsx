import { useState } from "react";
import Dashboard from "@/components/Dashboard";
import BudgetTracker from "@/components/BudgetTracker";
import SavingsGoals from "@/components/SavingsGoals";
import EducationHub from "@/components/EducationHub";
import Navigation from "@/components/Navigation";
import AuthNavbar from "@/components/AuthNavbar";
import heroImage from "@/assets/hero-image.jpg";
import { Icon } from "@iconify/react";

const Index = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'budget':
        return <BudgetTracker />;
      case 'savings':
        return <SavingsGoals />;
      case 'education':
        return <EducationHub />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-background to-secondary/50">
      {/* Navbar */}
      <AuthNavbar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div>
        {/* Hero Section - only show on dashboard */}
        {activeTab === 'dashboard' && (
          <div className="relative h-80 md:h-96 overflow-hidden">
            <img 
              src={heroImage} 
              alt="ZimFinance - Financial empowerment for Zimbabwe" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary-light/80 to-accent/70" />
            <div className="absolute inset-0 flex items-center justify-center text-center text-white">
              <div className="animate-fade-in space-y-6">
                <div className="flex items-center justify-center mb-6">
                  <Icon icon="solar:dollar-minimalistic-bold-duotone" className="w-20 h-20 text-yellow-300" />
                </div>
                <h1 className="text-4xl md:text-6xl font-bold">ZimFinance</h1>
                <p className="text-xl md:text-2xl opacity-95 max-w-3xl mx-auto leading-relaxed">
                  Your smart financial companion for a brighter financial future in Zimbabwe
                </p>
                <div className="flex items-center justify-center gap-8 pt-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">10k+</div>
                    <div className="text-sm opacity-90">Users</div>
                  </div>
                  <div className="w-1 h-8 bg-white/30"></div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">$2M+</div>
                    <div className="text-sm opacity-90">Saved</div>
                  </div>
                  <div className="w-1 h-8 bg-white/30"></div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">4.9★</div>
                    <div className="text-sm opacity-90">Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Alternative Navigation (hidden by default, can be enabled if needed) */}
        <div className="hidden">
          <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8 pb-20 md:pb-8">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Index;
