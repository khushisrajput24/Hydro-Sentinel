import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

export default function UsageChart({ metrics }) {
  const chartData = metrics.slice(0, 24).reverse().map(m => ({
    time: format(new Date(m.timestamp), 'HH:mm'),
    flow: m.flow_rate || 0,
    pressure: m.pressure || 0,
  }));

  return (
    <Card className="border-0 shadow-xl shadow-blue-500/10 bg-gradient-to-br from-white to-blue-50/30 backdrop-blur-sm">
      <CardHeader className="border-b border-blue-100/50">
        <CardTitle className="text-lg">24-Hour Consumption Pattern</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorFlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0d7ab5" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#0d7ab5" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="time" 
              stroke="#6b7280"
              style={{ fontSize: '12px', fontWeight: '500' }}
            />
            <YAxis 
              stroke="#6b7280"
              style={{ fontSize: '12px', fontWeight: '500' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: 'none',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                padding: '12px'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="flow" 
              stroke="#0d7ab5" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorFlow)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}