import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.39.3";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_ANON_KEY") ?? "",
      {
        global: {
          headers: { Authorization: req.headers.get("Authorization")! },
        },
      }
    );

    // Get current user
    const {
      data: { user },
    } = await supabaseClient.auth.getUser();

    if (!user) {
      throw new Error("Not authenticated");
    }

    // Fetch user's transactions
    const { data: transactions } = await supabaseClient
      .from("transactions")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false })
      .limit(30);

    if (!transactions || transactions.length === 0) {
      return new Response(
        JSON.stringify({
          insights: [
            "Start tracking your expenses to get personalized AI insights.",
            "Add your income sources to see a complete financial picture.",
            "Set financial goals to stay motivated!",
          ],
        }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Calculate basic stats
    const totalExpenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    // Prepare context for AI
    const context = `User has ${transactions.length} transactions. Total income: ₹${totalIncome}. Total expenses: ₹${totalExpenses}. Latest transactions: ${transactions.slice(0, 5).map((t) => `${t.type} of ₹${t.amount} for ${t.description}`).join(", ")}.`;

    // Call Lovable AI Gateway
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: "You are a helpful financial advisor. Provide 3 brief, actionable insights based on the user's financial data. Each insight should be one sentence. Focus on spending patterns, savings opportunities, and financial health.",
          },
          {
            role: "user",
            content: context,
          },
        ],
      }),
    });

    if (!aiResponse.ok) {
      console.error("AI API error:", await aiResponse.text());
      throw new Error("Failed to get AI insights");
    }

    const aiData = await aiResponse.json();
    const aiText = aiData.choices[0].message.content;

    // Parse AI response into array of insights
    const insights = aiText
      .split("\n")
      .filter((line: string) => line.trim().length > 0)
      .map((line: string) => line.replace(/^[\d\-\.\*]\s*/, "").trim())
      .slice(0, 3);

    return new Response(
      JSON.stringify({ insights }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("Error in ai-insights function:", error);
    return new Response(
      JSON.stringify({
        error: error.message,
        insights: [
          "Track your spending regularly to identify patterns.",
          "Consider setting aside 20% of your income for savings.",
          "Review your subscriptions and recurring expenses monthly.",
        ],
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
