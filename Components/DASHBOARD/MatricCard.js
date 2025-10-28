import React from 'react';
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function MetricCard({ 
  title, 
  value, 
  unit, 
  icon: Icon, 
  trend, 
  trendDirection,
  status = "normal",
  subtitle 
}) {
  const statusColors = {
    normal: "from-blue-500 to-cyan-500",
    warning: "from-amber-500 to-orange-500",
    critical: "from-red-500 to-rose-500",
    good: "from-emerald-500 to-teal-500"
  };

  const bgColors = {
    normal: "bg-blue-50/50",
    warning: "bg-amber-50/50",
    critical: "bg-red-50/50",
    good: "bg-emerald-50/50"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className={`relative overflow-hidden border-0 shadow-lg shadow-black/5 ${bgColors[status]} backdrop-blur-sm`}>
        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${statusColors[status]} rounded-full blur-3xl opacity-20 transform translate-x-16 -translate-y-16`} />
        
        <div className="relative p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{title}</p>
              {subtitle && (
                <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
              )}
            </div>
            <div className={`p-3 rounded-2xl bg-gradient-to-br ${statusColors[status]} shadow-lg`}>
              <Icon className="w-5 h-5 text-white" />
            </div>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-gray-900">{value}</span>
            <span className="text-lg text-gray-500 font-medium">{unit}</span>
          </div>

          {trend !== undefined && (
            <div className="mt-3 flex items-center gap-2">
              <div className={`px-2 py-1 rounded-full text-xs font-semibold ${
                trendDirection === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
              }`}>
                {trendDirection === 'up' ? '↑' : '↓'} {trend}%
              </div>
              <span className="text-xs text-gray-500">vs last hour</span>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}