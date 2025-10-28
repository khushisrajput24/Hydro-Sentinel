import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Beaker, Droplets, TestTube, Activity } from "lucide-react";

import QualityGauge from "../components/quality/QualityGauge";
import HeavyMetalsTable from "../components/quality/HeavyMetalsTable";
import MetricCard from "../components/dashboard/MetricCard";

export default function Quality() {
  const { data: readings = [] } = useQuery({
    queryKey: ['quality-readings'],
    queryFn: () => base44.entities.QualityReading.list('-timestamp', 50),
    refetchInterval: 10000,
  });

  const latestReading = readings[0];

  const qualityStatus = latestReading?.quality_status || 'safe';
  const statusConfig = {
    safe: { status: 'good', text: 'SAFE' },
    warning: { status: 'warning', text: 'WARNING' },
    critical: { status: 'critical', text: 'CRITICAL' }
  };

  const tdsValue = latestReading?.tds || 0;

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
            Water Quality Monitor
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Real-time quality parameters and contamination detection</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MetricCard
            title="Water Quality"
            value={statusConfig[qualityStatus].text}
            unit=""
            icon={Beaker}
            status={statusConfig[qualityStatus].status}
            subtitle="Overall status"
          />
          <MetricCard
            title="TDS Level"
            value={tdsValue.toFixed(0)}
            unit="ppm"
            icon={Droplets}
            status={tdsValue <= 500 ? "good" : tdsValue <= 1000 ? "warning" : "critical"}
            subtitle="Total Dissolved Solids"
          />
        </div>

        {latestReading && (
          <div className="grid md:grid-cols-1 gap-6">
            <QualityGauge
              title="TDS Monitor (Total Dissolved Solids)"
              value={tdsValue}
              min={0}
              max={1500}
              unit="ppm"
              safeRange={[0, 500]}
              icon={Droplets}
            />
          </div>
        )}

        <HeavyMetalsTable reading={latestReading} />
      </div>
    </div>
  );
}