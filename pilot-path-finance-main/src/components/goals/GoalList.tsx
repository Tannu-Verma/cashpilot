import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

export const GoalList = () => {
  const [goals, setGoals] = useState<any[]>([]);
  const [addAmounts, setAddAmounts] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadGoals();
  }, []);

  const loadGoals = async () => {
    const { data } = await supabase
      .from("goals")
      .select("*")
      .eq("status", "active")
      .order("created_at", { ascending: false });

    if (data) {
      setGoals(data);
    }
    setLoading(false);
  };

  const handleAddAmount = async (goalId: string) => {
    const amount = parseFloat(addAmounts[goalId] || "0");
    if (amount <= 0) return;

    const goal = goals.find((g) => g.id === goalId);
    const newAmount = Number(goal.current_amount) + amount;

    const { error } = await supabase
      .from("goals")
      .update({
        current_amount: newAmount,
        status: newAmount >= Number(goal.target_amount) ? "completed" : "active",
      })
      .eq("id", goalId);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update goal",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Amount added",
        description: `₹${amount} added to your goal`,
      });
      setAddAmounts((prev) => ({ ...prev, [goalId]: "" }));
      loadGoals();
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from("goals")
      .delete()
      .eq("id", id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete goal",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Deleted",
        description: "Goal removed successfully",
      });
      loadGoals();
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (goals.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-muted-foreground">No goals yet. Create your first financial goal!</p>
      </Card>
    );
  }

  return (
    <div className="grid gap-6">
      {goals.map((goal) => {
        const progress = (Number(goal.current_amount) / Number(goal.target_amount)) * 100;
        const isCompleted = progress >= 100;

        return (
          <Card key={goal.id} className="p-6">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold">{goal.title}</h3>
                  {goal.deadline && (
                    <p className="text-sm text-muted-foreground">
                      Deadline: {format(new Date(goal.deadline), "MMM d, yyyy")}
                    </p>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(goal.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">
                    ₹{Number(goal.current_amount).toLocaleString()} / ₹{Number(goal.target_amount).toLocaleString()}
                  </span>
                </div>
                <Progress value={Math.min(progress, 100)} className="h-2" />
                <p className="text-xs text-muted-foreground text-right">
                  {Math.round(progress)}% completed
                </p>
              </div>

              {!isCompleted && (
                <div className="flex gap-2">
                  <Input
                    type="number"
                    placeholder="Amount to add"
                    value={addAmounts[goal.id] || ""}
                    onChange={(e) =>
                      setAddAmounts((prev) => ({ ...prev, [goal.id]: e.target.value }))
                    }
                  />
                  <Button onClick={() => handleAddAmount(goal.id)}>
                    <Plus className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>
              )}

              {isCompleted && (
                <div className="bg-success/10 text-success px-4 py-2 rounded-lg text-center font-medium">
                  🎉 Goal Completed!
                </div>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
};
