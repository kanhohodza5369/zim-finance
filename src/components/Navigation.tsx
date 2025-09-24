import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@iconify/react";

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Navigation = ({ activeTab, onTabChange }: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: 'solar:home-2-bold-duotone' },
    { id: 'budget', label: 'Budget', icon: 'solar:wallet-money-bold-duotone' },
    { id: 'savings', label: 'Goals', icon: 'solar:target-bold-duotone' },
    { id: 'education', label: 'Learn', icon: 'solar:book-bookmark-bold-duotone' },
  ];

  const handleTabClick = (tabId: string) => {
    onTabChange(tabId);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex bg-white/90 backdrop-blur-lg border border-border/50 rounded-2xl p-2 shadow-xl shadow-primary/10">
        <div className="flex gap-1">
          {tabs.map((tab) => {
            return (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "ghost"}
                size="sm"
                onClick={() => handleTabClick(tab.id)}
                className={`flex items-center gap-3 rounded-xl px-6 py-3 transition-all duration-300 ${
                  activeTab === tab.id 
                    ? "bg-gradient-to-r from-primary via-primary-light to-accent text-white shadow-lg shadow-primary/25 scale-105" 
                    : "hover:bg-primary/10 hover:scale-102"
                }`}
              >
                <Icon icon={tab.icon} className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </Button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        {/* Mobile Menu Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="fixed top-4 right-4 z-50 bg-white/90 backdrop-blur-lg border-primary/20 hover:bg-primary/10"
        >
          <Icon icon={isMobileMenuOpen ? "solar:close-square-bold" : "solar:hamburger-menu-bold"} className="w-5 h-5" />
        </Button>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setIsMobileMenuOpen(false)} />
        )}

        {/* Mobile Menu */}
        <nav className={`fixed top-0 right-0 h-full w-72 bg-white/95 backdrop-blur-xl shadow-2xl z-50 transform transition-all duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="p-6 pt-20">
            <div className="space-y-3">
              {tabs.map((tab) => {
                return (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? "default" : "ghost"}
                    size="sm"
                    onClick={() => handleTabClick(tab.id)}
                    className={`w-full justify-start gap-4 h-14 text-base rounded-xl ${
                      activeTab === tab.id 
                        ? "bg-gradient-to-r from-primary via-primary-light to-accent text-white shadow-lg" 
                        : "hover:bg-primary/10"
                    }`}
                  >
                    <Icon icon={tab.icon} className="w-6 h-6" />
                    <span className="font-medium">{tab.label}</span>
                  </Button>
                );
              })}
            </div>
          </div>
        </nav>
      </div>

      {/* Bottom Navigation for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-border/50 p-3 z-30 shadow-2xl shadow-primary/10">
        <div className="flex justify-around">
          {tabs.map((tab) => {
            return (
              <Button
                key={tab.id}
                variant="ghost"
                size="sm"
                onClick={() => handleTabClick(tab.id)}
                className={`flex flex-col items-center gap-2 h-auto py-3 px-4 rounded-xl transition-all duration-300 ${
                  activeTab === tab.id 
                    ? "text-primary bg-primary/10 scale-110" 
                    : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                }`}
              >
                <Icon icon={tab.icon} className="w-6 h-6" />
                <span className="text-xs font-medium">{tab.label}</span>
              </Button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default Navigation;