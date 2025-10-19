import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const GoalsOverview = () => {
  const [goals, setGoals] = useState<any[]>([]);

  useEffect(() => {
    loadGoals();
  }, []);

  const loadGoals = async () => {
    const { data } = await supabase
      .from("goals")
      .select("*")
      .eq("status", "active")
      .limit(3);

    if (data) {
      setGoals(data);
    }
  };

  if (goals.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground mb-4">No active goals yet.</p>
        <Link to="/goals">
          <Button>Create Your First Goal</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {goals.map((goal) => {
        const progress = (Number(goal.current_amount) / Number(goal.target_amount)) * 100;
        
        return (
          <div key={goal.id} className="space-y-2">
            <div className="flex justify-between items-center">
              <p className="font-medium">{goal.title}</p>
              <p className="text-sm text-muted-foreground">
                ₹{Number(goal.current_amount).toLocaleString()} / ₹{Number(goal.target_amount).toLocaleString()}
              </p>
            </div>
            <Progress value={progress} className="h-2" />
            <p className="text-xs text-muted-foreground">{Math.round(progress)}% completed</p>
          </div>
        );
      })}
      
      <Link to="/goals">
        <Button variant="outline" className="w-full mt-4">View All Goals</Button>
      </Link>
    </div>
  );
};
