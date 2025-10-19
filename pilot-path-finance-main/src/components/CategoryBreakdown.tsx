import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const data = [
  { name: 'Food & Dining', value: 850, color: 'hsl(38 92% 50%)' },
  { name: 'Transportation', value: 420, color: 'hsl(217 91% 35%)' },
  { name: 'Shopping', value: 680, color: 'hsl(189 94% 43%)' },
  { name: 'Entertainment', value: 320, color: 'hsl(142 71% 45%)' },
  { name: 'Bills & Utilities', value: 950, color: 'hsl(0 84% 60%)' },
];

export const CategoryBreakdown = () => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px'
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};
