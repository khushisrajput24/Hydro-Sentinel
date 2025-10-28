import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function QualityGauge({ title, value, min, max, unit, safeRange, icon: Icon }) {
  const percentage = ((value - min) / (max - min)) * 100;
  const isInSafeRange = value >= safeRange[0] && value <= safeRange[1];

  const getColor = () => {
    if (isInSafeRange) return 'from-emerald-500 to-teal-500';
    return 'from-red-500 to-rose-500';
  };

  return (
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Icon className="w-4 h-4 text-gray-600" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="text-center">
            <p className="text-4xl font-bold text-gray-900">{value.toFixed(2)}</p>
            <p className="text-sm text-gray-500 mt-1">{unit}</p>
          </div>
          
          <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className={`absolute left-0 top-0 h-full bg-gradient-to-r ${getColor()} transition-all duration-500 rounded-full`}
              style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
            />
          </div>

          <div className={`text-center text-sm font-semibold ${
            isInSafeRange ? 'text-emerald-600' : 'text-red-600'
          }`}>
            {isInSafeRange ? '✓ Within Safe Range' : '⚠ Outside Safe Range'}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}