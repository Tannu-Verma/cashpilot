import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { format } from "date-fns";

export const RecentTransactions = () => {
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    const { data } = await supabase
      .from("transactions")
      .select("*, categories(name, icon)")
      .order("date", { ascending: false })
      .limit(5);

    if (data) {
      setTransactions(data);
    }
  };

  if (transactions.length === 0) {
    return <p className="text-muted-foreground text-center py-8">No transactions yet. Add your first one!</p>;
  }

  return (
    <div className="space-y-4">
      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="text-2xl">{transaction.categories?.icon || "💰"}</div>
            <div>
              <p className="font-medium">{transaction.description || "Transaction"}</p>
              <p className="text-sm text-muted-foreground">
                {transaction.categories?.name} • {format(new Date(transaction.date), "MMM d, yyyy")}
              </p>
            </div>
          </div>
          <p className={`font-semibold ${transaction.type === "income" ? "text-success" : "text-destructive"}`}>
            {transaction.type === "income" ? "+" : "-"}₹{Number(transaction.amount).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
};
