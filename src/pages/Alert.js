import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertTriangle, CheckCircle, Clock, MapPin, X } from "lucide-react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function Alert() {
  const [filter, setFilter] = useState('all');
  const queryClient = useQueryClient();


  const { data: alerts = [] } = useQuery({
    queryKey: ['alerts'],
    queryFn: () => base44.entities.Alert.list('-timestamp', 100),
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

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : filter === 'active' 
      ? alerts.filter(a => !a.resolved)
      : alerts.filter(a => a.resolved);

  const severityColors = {
    critical: "bg-red-100 text-red-700 border-red-200",
    high: "bg-orange-100 text-orange-700 border-orange-200",
    medium: "bg-yellow-100 text-yellow-700 border-yellow-200",
    low: "bg-blue-100 text-blue-700 border-blue-200"
  };

  const severityIcons = {
    critical: AlertTriangle,
    high: AlertTriangle,
    medium: Clock,
    low: Clock
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
              Alert Management
            </h1>
            <p className="text-gray-500 mt-2 font-medium">Monitor and respond to system alerts</p>
          </div>
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList className="bg-white shadow-md">
              <TabsTrigger value="all">All Alerts</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="resolved">Resolved</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader className="border-b border-gray-100">
            <CardTitle className="flex items-center justify-between">
              <span>Alert History</span>
              <Badge variant="secondary" className="text-sm">
                {filteredAlerts.length} alerts
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <AnimatePresence mode="popLayout">
              {filteredAlerts.length > 0 ? (
                <div className="space-y-3">
                  {filteredAlerts.map((alert) => {
                    const Icon = severityIcons[alert.severity];
                    
                    return (
                      <motion.div
                        key={alert.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className={`border-2 rounded-xl p-5 ${
                          alert.resolved 
                            ? 'border-gray-200 bg-gray-50/50' 
                            : 'border-red-200 bg-red-50/50'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl ${
                            alert.resolved ? 'bg-gray-200' : severityColors[alert.severity]
                          }`}>
                            {alert.resolved ? (
                              <CheckCircle className="w-5 h-5 text-gray-600" />
                            ) : (
                              <Icon className="w-5 h-5" />
                            )}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3 mb-2">
                              <div>
                                <p className="font-bold text-gray-900 text-lg">
                                  {alert.alert_type.replace(/_/g, ' ').toUpperCase()}
                                </p>
                                <Badge 
                                  variant="secondary" 
                                  className={`mt-2 ${severityColors[alert.severity]} border`}
                                >
                                  {alert.severity.toUpperCase()}
                                </Badge>
                              </div>
                            </div>
                            
                            <p className="text-gray-700 mb-3">{alert.message}</p>
                            
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                <span>{alert.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-4 h-4" />
                                <span>{format(new Date(alert.timestamp), 'MMM d, yyyy HH:mm')}</span>
                              </div>
                              {alert.metric_value && (
                                <span className="font-medium">Value: {alert.metric_value}</span>
                              )}
                            </div>

                            {alert.resolved && (
                              <p className="text-xs text-emerald-600 mt-2 font-medium">
                                ✓ Resolved on {format(new Date(alert.resolved_at), 'MMM d, yyyy HH:mm')}
                              </p>
                            )}
                          </div>

                          {!alert.resolved && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => resolveAlertMutation.mutate(alert.id)}
                              className="flex-shrink-0"
                            >
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Resolve
                            </Button>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                  <p className="text-lg font-semibold text-gray-900">No {filter} alerts</p>
                  <p className="text-sm text-gray-500 mt-1">System is running smoothly</p>
                </div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
