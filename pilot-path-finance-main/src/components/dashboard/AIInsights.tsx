import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Brain, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const AIInsights = () => {
  const [insights, setInsights] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadInsights();
  }, []);

  const loadInsights = async () => {
    try {
      const { data, error } = await supabase.functions.invoke("ai-insights");

      if (error) throw error;

      if (data?.insights) {
        setInsights(data.insights);
      }
    } catch (error: any) {
      console.error("Error loading AI insights:", error);
      // Set default insights if AI call fails
      setInsights([
        "Your spending has been consistent this month.",
        "Consider setting aside 20% of your income for savings.",
        "You're on track with your financial goals!",
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {insights.map((insight, index) => (
        <div
          key={index}
          className="flex gap-3 p-4 rounded-lg border bg-muted/50"
        >
          <Brain className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
          <p className="text-sm">{insight}</p>
        </div>
      ))}
    </div>
  );
};
