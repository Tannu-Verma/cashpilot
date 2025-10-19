import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TrendingUp, Brain, Shield, Target, PieChart, Bell } from "lucide-react";
import { SpendingChart } from "@/components/SpendingChart";
import { CategoryBreakdown } from "@/components/CategoryBreakdown";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto space-y-8">
          <div className="inline-block">
            <div className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent text-5xl lg:text-7xl font-bold tracking-tight">
              CashPilots
            </div>
          </div>
          <h1 className="text-3xl lg:text-5xl font-bold text-foreground">
            Your AI Financial Co-Pilot
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Smart insights, autonomous recommendations, and personalized guidance 
            to help you master your finances effortlessly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/auth">
              <Button size="lg" className="text-lg px-8 shadow-[var(--shadow-glow)] bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                Get Started Free
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button size="lg" variant="outline" className="text-lg px-8">
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">AI-Powered Insights</h3>
            <p className="text-muted-foreground">
              Advanced machine learning analyzes your spending patterns and provides 
              intelligent recommendations tailored to your lifestyle.
            </p>
          </Card>

          <Card className="p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-success to-accent flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-success-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Smart Goal Tracking</h3>
            <p className="text-muted-foreground">
              Set savings goals and let our AI automatically adjust your budget, 
              predict milestones, and keep you motivated along the way.
            </p>
          </Card>

          <Card className="p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-warning to-destructive flex items-center justify-center mb-4">
              <Bell className="w-6 h-6 text-warning-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Proactive Alerts</h3>
            <p className="text-muted-foreground">
              Get real-time notifications about spending anomalies, upcoming bills, 
              and personalized saving opportunities.
            </p>
          </Card>

          <Card className="p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
              <PieChart className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Smart Categorization</h3>
            <p className="text-muted-foreground">
              Automatically categorizes all your transactions using NLP, 
              making expense tracking effortless and accurate.
            </p>
          </Card>

          <Card className="p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-success to-primary flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-success-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Predictive Analytics</h3>
            <p className="text-muted-foreground">
              Forecast future expenses and income trends with reinforcement learning 
              that adapts to your changing financial behavior.
            </p>
          </Card>

          <Card className="p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Bank-Level Security</h3>
            <p className="text-muted-foreground">
              Your data is encrypted end-to-end with enterprise-grade security. 
              Your privacy and trust are our top priorities.
            </p>
          </Card>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Visualize Your Financial Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Beautiful, intuitive dashboards that turn complex financial data 
            into actionable insights.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          <Card className="p-6 shadow-[var(--shadow-card)]">
            <h3 className="text-lg font-semibold mb-4">Spending Trends</h3>
            <SpendingChart />
          </Card>

          <Card className="p-6 shadow-[var(--shadow-card)]">
            <h3 className="text-lg font-semibold mb-4">Category Breakdown</h3>
            <CategoryBreakdown />
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="p-12 text-center shadow-[var(--shadow-glow)] bg-gradient-to-br from-card to-muted/20">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Take Control?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of users who've transformed their financial lives with CashPilots. 
            Start your journey today, completely free.
          </p>
          <Button size="lg" className="text-lg px-12 shadow-[var(--shadow-glow)] bg-gradient-to-r from-primary to-secondary hover:opacity-90">
            Start Your Free Trial
          </Button>
        </Card>
      </section>
    </div>
  );
};

export default Index;
