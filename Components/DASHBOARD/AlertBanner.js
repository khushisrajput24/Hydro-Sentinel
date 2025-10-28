import React from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, X, CheckCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AlertBanner({ alerts, onDismiss }) {
  const severityConfig = {
    critical: {
      bg: "bg-gradient-to-r from-red-500 to-rose-500",
      icon: AlertTriangle,
      textColor: "text-white"
    },
    high: {
      bg: "bg-gradient-to-r from-orange-500 to-amber-500",
      icon: AlertTriangle,
      textColor: "text-white"
    },
    medium: {
      bg: "bg-gradient-to-r from-yellow-400 to-amber-400",
      icon: Info,
      textColor: "text-gray-900"
    },
    low: {
      bg: "bg-gradient-to-r from-blue-400 to-cyan-400",
      icon: Info,
      textColor: "text-white"
    }
  };

  const activeAlerts = alerts.filter(a => !a.resolved);

  return (
    <AnimatePresence>
      {activeAlerts.map((alert) => {
        const config = severityConfig[alert.severity];
        const Icon = config.icon;
        
        return (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`${config.bg} rounded-2xl shadow-lg shadow-black/10 p-4 mb-4`}
          >
            <div className="flex items-start gap-3">
              <Icon className={`w-5 h-5 ${config.textColor} mt-0.5 flex-shrink-0`} />
              <div className="flex-1 min-w-0">
                <p className={`font-semibold ${config.textColor} text-sm`}>
                  {alert.alert_type.replace(/_/g, ' ').toUpperCase()}
                </p>
                <p className={`${config.textColor} text-sm mt-1 opacity-90`}>
                  {alert.message}
                </p>
                <p className={`${config.textColor} text-xs mt-2 opacity-75`}>
                  Location: {alert.location} • {new Date(alert.timestamp).toLocaleString()}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className={`${config.textColor} hover:bg-white/20 flex-shrink-0`}
                onClick={() => onDismiss(alert.id)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        );
      })}
    </AnimatePresence>
  );
}