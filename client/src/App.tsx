import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SportsGrid from "@/components/SportsGrid";
import Dashboard from "@/components/Dashboard";
import RoleSelector from "@/components/RoleSelector";
import DrillsGrid from "@/components/DrillsGrid";
import AgentsGrid from "@/components/AgentsGrid";
import NotFound from "@/pages/not-found";

function HomePage() {
  const [selectedRole, setSelectedRole] = useState<'athlete' | 'parent' | 'coach' | undefined>();
  const [showDashboard, setShowDashboard] = useState(false);

  // Mock authentication state - todo: remove mock functionality
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleRoleSelect = (role: 'athlete' | 'parent' | 'coach') => {
    setSelectedRole(role);
    // Simulate authentication after role selection
    setTimeout(() => {
      setIsAuthenticated(true);
      setShowDashboard(true);
    }, 1000);
  };

  if (showDashboard && isAuthenticated) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-20 px-4">
          <div className="max-w-6xl mx-auto py-8">
            <Dashboard />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {!selectedRole ? (
          <>
            <HeroSection />
            <AgentsGrid />
            <div className="px-4 py-16">
              <div className="max-w-4xl mx-auto">
                <RoleSelector
                  selectedRole={selectedRole}
                  onRoleSelect={handleRoleSelect}
                />
              </div>
            </div>
          </>
        ) : (
          <div className="px-4 py-16">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-2xl font-bold mb-4">
                  Great choice! Let's get started with your {selectedRole} journey.
                </h2>
                <p className="text-muted-foreground">
                  Choose a sport below to begin your personalized assessment.
                </p>
              </div>
              <SportsGrid />
              <DrillsGrid />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  // Enable dark mode by default for Netflix-style aesthetic
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
