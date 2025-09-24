import React from 'react';
import { Button } from "@/components/ui/button";
import { Wallet, User, Settings, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from '@/hooks/use-toast';
import { Icon } from "@iconify/react";

interface AuthNavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const AuthNavbar = ({ activeTab, onTabChange }: AuthNavbarProps) => {
  const { user, signOut } = useAuth();
  const { toast } = useToast();

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Signed out",
      description: "You have been successfully signed out.",
    });
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'solar:home-2-bold-duotone' },
    { id: 'budget', label: 'Budget', icon: 'solar:wallet-money-bold-duotone' },
    { id: 'savings', label: 'Goals', icon: 'solar:target-bold-duotone' },
    { id: 'education', label: 'Learn', icon: 'solar:book-bookmark-bold-duotone' },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-lg border-b border-border shadow-lg sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-primary via-primary-light to-accent rounded-xl">
              <Icon icon="solar:dollar-minimalistic-bold-duotone" className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-primary">ZimFinance</h1>
              <p className="text-xs text-muted-foreground">Your Financial Companion</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "default" : "ghost"}
                size="sm"
                onClick={() => onTabChange(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                  activeTab === item.id 
                    ? "bg-gradient-to-r from-primary via-primary-light to-accent text-white shadow-lg shadow-primary/25" 
                    : "hover:bg-primary/10 text-foreground"
                }`}
              >
                <Icon icon={item.icon} className="w-4 h-4" />
                <span className="font-medium">{item.label}</span>
              </Button>
            ))}
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <User className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-1.5">
                  <p className="text-sm font-medium">{user?.email}</p>
                  <p className="text-xs text-muted-foreground">Manage your account</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="w-4 h-4 mr-2" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut} className="text-destructive">
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-border shadow-lg z-30">
        <div className="flex justify-around items-center py-2">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center gap-1 h-auto py-2 px-3 rounded-xl transition-all duration-300 ${
                activeTab === item.id 
                  ? "text-primary bg-primary/10 scale-110" 
                  : "text-muted-foreground hover:text-primary hover:bg-primary/5"
              }`}
            >
              <Icon icon={item.icon} className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default AuthNavbar;