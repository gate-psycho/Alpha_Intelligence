'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Week 1', attendance: 95, activity: 78 },
  { name: 'Week 2', attendance: 92, activity: 85 },
  { name: 'Week 3', attendance: 94, activity: 88 },
  { name: 'Week 4', attendance: 96, activity: 92 },
  { name: 'Week 5', attendance: 97, activity: 95 },
  { name: 'Week 6', attendance: 95, activity: 91 },
];

export function ReportChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={data}
        margin={{
          top: 5,
          right: 30,
          left: 20,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
            dataKey="name"
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
        />
        <YAxis 
            stroke="hsl(var(--muted-foreground))"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}%`}
        />
        <Tooltip
            cursor={{ fill: 'hsl(var(--secondary))' }}
            contentStyle={{ 
            background: 'hsl(var(--background))', 
            border: '1px solid hsl(var(--border))',
            borderRadius: 'var(--radius)'
            }}
        />
        <Legend />
        <Line type="monotone" dataKey="attendance" stroke="hsl(var(--primary))" activeDot={{ r: 8 }} />
        <Line type="monotone" dataKey="activity" stroke="hsl(var(--chart-2))" />
      </LineChart>
    </ResponsiveContainer>
  );
}
