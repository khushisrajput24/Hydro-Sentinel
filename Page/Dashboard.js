import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Droplets, Gauge, Activity, AlertTriangle, TrendingDown, Beaker } from "lucide-react";

import MetricCard from "../components/dashboard/MetricCard";
import AlertBanner from "../components/dashboard/AlertBanner";
import LiveMonitor from "../components/dashboard/LiveMonitor";

export default function Dashboard() {
  const queryClient = useQueryClient();

  const { data: metrics = [] } = useQuery({
    queryKey: ['water-metrics'],
    queryFn: () => base44.entities.WaterMetric.list('-timestamp', 50),
    refetchInterval: 5000,
  });

  const { data: qualityReadings = [] } = useQuery({
    queryKey: ['quality-readings'],
    queryFn: () => base44.entities.QualityReading.list('-timestamp', 20),
    refetchInterval: 5000,
  });

  const { data: alerts = [] } = useQuery({
    queryKey: ['alerts'],
    queryFn: () => base44.entities.Alert.list('-timestamp', 20),
  });

  const resolveAlertMutation = useMutation({
    mutationFn: (alertId) => base44.entities.Alert.update(alertId, { 
      resolved: true, 
      resolved_at: new Date().toISOString() 
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alerts'] });
    },
  });

  const latestMetric = metrics[0];
  const latestQuality = qualityReadings[0];
  
  const avgFlowRate = metrics.length > 0 
    ? (metrics.reduce((sum, m) => sum + (m.flow_rate || 0), 0) / metrics.length).toFixed(1)
    : '0.0';
  
  const avgPressure = metrics.length > 0
    ? (metrics.reduce((sum, m) => sum + (m.pressure || 0), 0) / metrics.length).toFixed(1)
    : '0.0';

  const totalUsage = metrics.length > 0
    ? metrics.reduce((sum, m) => sum + (m.daily_usage || 0), 0).toFixed(0)
    : '0';

  const leakCount = metrics.filter(m => m.leak_detected).length;

  const qualityStatus = latestQuality?.quality_status || 'safe';
  const tdsValue = latestQuality?.tds || 0;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Water Intelligence Dashboard
            </h1>
            <p className="text-gray-500 mt-2 font-medium">Real-time monitoring and analytics</p>
          </div>
          <div className="flex items-center gap-2 bg-white rounded-2xl px-4 py-2 shadow-lg shadow-blue-500/10">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-sm font-semibold text-gray-700">System Active</span>
          </div>
        </div>

        <AlertBanner 
          alerts={alerts} 
          onDismiss={(id) => resolveAlertMutation.mutate(id)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Flow Rate"
            value={(latestMetric?.flow_rate || 0).toFixed(1)}
            unit="L/min"
            icon={Droplets}
            status="normal"
            subtitle="Current flow"
          />
          <MetricCard
            title="Pressure"
            value={(latestMetric?.pressure || 0).toFixed(1)}
            unit="PSI"
            icon={Gauge}
            status="normal"
            subtitle="System pressure"
          />
          <MetricCard
            title="Total Usage"
            value={totalUsage}
            unit="Liters"
            icon={Activity}
            status="good"
            subtitle="Today's consumption"
          />
          <MetricCard
            title="Leak Detection"
            value={leakCount}
            unit="alerts"
            icon={AlertTriangle}
            status={leakCount > 0 ? "critical" : "good"}
            subtitle="Active warnings"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <LiveMonitor metrics={metrics} />
          </div>

          <div className="bg-gradient-to-br from-white to-cyan-50/30 backdrop-blur-sm rounded-2xl shadow-xl shadow-cyan-500/10 p-6 border-0">
            <div className="flex items-center gap-2 mb-6">
              <Beaker className="w-5 h-5 text-cyan-500" />
              <h3 className="font-bold text-lg text-gray-900">Water Quality</h3>
            </div>
            {latestQuality ? (
              <div className="space-y-4">
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-cyan-100/50">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Status</p>
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold ${
                    qualityStatus === 'safe' ? 'bg-emerald-100 text-emerald-700' :
                    qualityStatus === 'warning' ? 'bg-amber-100 text-amber-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {qualityStatus.toUpperCase()}
                  </div>
                </div>
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-cyan-100/50">
                  <p className="text-xs text-gray-500 mb-1">TDS (Total Dissolved Solids)</p>
                  <p className="text-2xl font-bold text-gray-900">{tdsValue.toFixed(0)} ppm</p>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <Beaker className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="text-sm">No quality data available</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}