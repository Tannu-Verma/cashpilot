import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const TransactionList = () => {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    const { data } = await supabase
      .from("transactions")
      .select("*, categories(name, icon)")
      .order("date", { ascending: false });

    if (data) {
      setTransactions(data);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from("transactions")
      .delete()
      .eq("id", id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to delete transaction",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Deleted",
        description: "Transaction removed successfully",
      });
      loadTransactions();
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (transactions.length === 0) {
    return <div className="text-center py-8 text-muted-foreground">No transactions yet. Add your first one!</div>;
  }

  return (
    <div className="space-y-2">
      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-center gap-3 flex-1">
            <div className="text-2xl">{transaction.categories?.icon || "💰"}</div>
            <div className="flex-1">
              <p className="font-medium">{transaction.description || "Transaction"}</p>
              <p className="text-sm text-muted-foreground">
                {transaction.categories?.name} • {format(new Date(transaction.date), "MMM d, yyyy")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <p className={`font-semibold ${transaction.type === "income" ? "text-success" : "text-destructive"}`}>
              {transaction.type === "income" ? "+" : "-"}₹{Number(transaction.amount).toLocaleString()}
            </p>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleDelete(transaction.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};
