import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Activity } from "lucide-react";

export default function LiveMonitor({ metrics }) {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 500);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const latestMetric = metrics[0];

  return (
    <Card className="border-0 shadow-xl shadow-blue-500/10 bg-gradient-to-br from-white to-blue-50/30 backdrop-blur-sm">
      <CardHeader className="border-b border-blue-100/50">
        <CardTitle className="flex items-center gap-2 text-lg">
          <div className="relative">
            <Activity className="w-5 h-5 text-blue-500" />
            {pulse && (
              <span className="absolute inset-0 w-5 h-5 rounded-full bg-blue-500 animate-ping opacity-75" />
            )}
          </div>
          Live System Monitor
          <span className="ml-2 px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full">
            ACTIVE
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        {latestMetric ? (
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-blue-100/50">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Flow Rate</p>
              <p className="text-2xl font-bold text-gray-900">{(latestMetric.flow_rate || 0).toFixed(1)}</p>
              <p className="text-xs text-gray-500 mt-1">L/min</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-blue-100/50">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Pressure</p>
              <p className="text-2xl font-bold text-gray-900">{(latestMetric.pressure || 0).toFixed(1)}</p>
              <p className="text-xs text-gray-500 mt-1">PSI</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-blue-100/50">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Location</p>
              <p className="text-sm font-semibold text-gray-900">{latestMetric.location || 'N/A'}</p>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-blue-100/50">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">Status</p>
              <p className={`text-sm font-semibold ${latestMetric.leak_detected ? 'text-red-600' : 'text-emerald-600'}`}>
                {latestMetric.leak_detected ? 'LEAK DETECTED' : 'NORMAL'}
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center text-gray-500 py-8">
            <Activity className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Waiting for sensor data...</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}