import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { AlertTriangle, CheckCircle, MapPin } from "lucide-react";
import { format } from 'date-fns';

export default function LeakDetection({ metrics }) {
  const leakMetrics = metrics.filter(m => m.leak_detected).slice(0, 5);

  return (
    <Card className="border-0 shadow-xl shadow-red-500/10 bg-gradient-to-br from-white to-red-50/20 backdrop-blur-sm">
      <CardHeader className="border-b border-red-100/50">
        <CardTitle className="flex items-center gap-2 text-lg">
          <AlertTriangle className="w-5 h-5 text-red-500" />
          Leak Detection Report
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        {leakMetrics.length > 0 ? (
          <div className="space-y-3">
            {leakMetrics.map((metric, idx) => (
              <div 
                key={metric.id}
                className="bg-red-50/50 backdrop-blur-sm border border-red-100 rounded-xl p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-red-500" />
                      <span className="font-semibold text-gray-900">{metric.location || 'Unknown'}</span>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>Flow Rate: <span className="font-medium">{(metric.flow_rate || 0).toFixed(1)} L/min</span></p>
                      <p>Pressure: <span className="font-medium">{(metric.pressure || 0).toFixed(1)} PSI</span></p>
                      <p className="text-xs text-gray-500">{format(new Date(metric.timestamp), 'MMM d, yyyy HH:mm')}</p>
                    </div>
                  </div>
                  <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-900">No Leaks Detected</p>
            <p className="text-xs text-gray-500 mt-1">System operating normally</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}