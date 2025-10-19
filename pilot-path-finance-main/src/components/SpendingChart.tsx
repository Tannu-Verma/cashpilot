import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { month: 'Jan', spending: 3200, income: 5000 },
  { month: 'Feb', spending: 2800, income: 5000 },
  { month: 'Mar', spending: 3500, income: 5200 },
  { month: 'Apr', spending: 3100, income: 5000 },
  { month: 'May', spending: 2900, income: 5000 },
  { month: 'Jun', spending: 3300, income: 5500 },
];

export const SpendingChart = () => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="month" className="text-xs" />
        <YAxis className="text-xs" />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px'
          }}
        />
        <Line 
          type="monotone" 
          dataKey="spending" 
          stroke="hsl(var(--destructive))" 
          strokeWidth={3}
          dot={{ fill: 'hsl(var(--destructive))' }}
        />
        <Line 
          type="monotone" 
          dataKey="income" 
          stroke="hsl(var(--success))" 
          strokeWidth={3}
          dot={{ fill: 'hsl(var(--success))' }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};
