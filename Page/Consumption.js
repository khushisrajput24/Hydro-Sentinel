import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { BarChart3, Droplets, TrendingUp } from "lucide-react";

import UsageChart from "../components/consumption/UsageChart";
import LeakDetection from "../components/consumption/LeakDetection";
import MetricCard from "../components/dashboard/MetricCard";

export default function Consumption() {
  const { data: metrics = [] } = useQuery({
    queryKey: ['water-metrics'],
    queryFn: () => base44.entities.WaterMetric.list('-timestamp', 100),
    refetchInterval: 10000,
  });

  const totalUsage = metrics.reduce((sum, m) => sum + (m.daily_usage || 0), 0);
  const avgFlowRate = metrics.length > 0 
    ? (metrics.reduce((sum, m) => sum + (m.flow_rate || 0), 0) / metrics.length).toFixed(1)
    : '0.0';

  const last24h = metrics.slice(0, 24);
  const prev24h = metrics.slice(24, 48);
  const usageChange = last24h.length > 0 && prev24h.length > 0
    ? (((last24h.reduce((s, m) => s + (m.daily_usage || 0), 0) - 
         prev24h.reduce((s, m) => s + (m.daily_usage || 0), 0)) / 
         (prev24h.reduce((s, m) => s + (m.daily_usage || 0), 0) || 1)) * 100).toFixed(1)
    : '0';

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Consumption Analytics
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Monitor usage patterns and detect anomalies</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MetricCard
            title="Total Consumption"
            value={totalUsage.toFixed(0)}
            unit="Liters"
            icon={Droplets}
            trend={Math.abs(parseFloat(usageChange))}
            trendDirection={parseFloat(usageChange) >= 0 ? 'up' : 'down'}
            status={parseFloat(usageChange) > 20 ? "warning" : "normal"}
            subtitle="Last 24 hours"
          />
          <MetricCard
            title="Average Flow"
            value={avgFlowRate}
            unit="L/min"
            icon={TrendingUp}
            status="normal"
            subtitle="Mean flow rate"
          />
          <MetricCard
            title="Active Sensors"
            value={new Set(metrics.map(m => m.location)).size}
            unit="locations"
            icon={BarChart3}
            status="good"
            subtitle="Monitoring points"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <UsageChart metrics={metrics} />
          </div>
          <div>
            <LeakDetection metrics={metrics} />
          </div>
        </div>
      </div>
    </div>
  );
}