import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Settings as SettingsIcon, Save, Sliders } from "lucide-react";
import { motion } from "framer-motion";

export default function Settings() {
  const queryClient = useQueryClient();

  const { data: thresholds = [] } = useQuery({
    queryKey: ['thresholds'],
    queryFn: () => base44.entities.Threshold.list(),
  });

  const createThresholdMutation = useMutation({
    mutationFn: (data) => base44.entities.Threshold.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['thresholds'] });
    },
  });

  const updateThresholdMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Threshold.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['thresholds'] });
    },
  });

  const [editingThreshold, setEditingThreshold] = useState(null);

  const handleSave = () => {
    if (editingThreshold.id) {
      updateThresholdMutation.mutate({ 
        id: editingThreshold.id, 
        data: editingThreshold 
      });
    } else {
      createThresholdMutation.mutate(editingThreshold);
    }
    setEditingThreshold(null);
  };

  const defaultThresholds = [
    { parameter: 'flow_rate', unit: 'L/min', min_safe: 5, max_safe: 50, warning_threshold: 3, critical_threshold: 1 },
    { parameter: 'pressure', unit: 'PSI', min_safe: 30, max_safe: 80, warning_threshold: 25, critical_threshold: 20 },
    { parameter: 'tds', unit: 'ppm', min_safe: 0, max_safe: 500, warning_threshold: 800, critical_threshold: 1000 },
    { parameter: 'lead', unit: 'ppb', min_safe: 0, max_safe: 15, warning_threshold: 10, critical_threshold: 15 },
  ];

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            System Settings
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Configure monitoring thresholds and alerts</p>
        </div>

        <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-indigo-50/20 backdrop-blur-sm">
          <CardHeader className="border-b border-indigo-100/50">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sliders className="w-5 h-5 text-indigo-500" />
              Safety Thresholds
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              {defaultThresholds.map((threshold, idx) => {
                const existing = thresholds.find(t => t.parameter === threshold.parameter);
                const currentThreshold = existing || threshold;

                return (
                  <motion.div
                    key={threshold.parameter}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-indigo-100/50"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900 capitalize">
                          {threshold.parameter.replace(/_/g, ' ')}
                        </h3>
                        <p className="text-sm text-gray-500">{threshold.unit}</p>
                      </div>
                      <Switch
                        checked={currentThreshold.enabled !== false}
                        onCheckedChange={(checked) => {
                          if (existing) {
                            updateThresholdMutation.mutate({
                              id: existing.id,
                              data: { ...existing, enabled: checked }
                            });
                          } else {
                            createThresholdMutation.mutate({ ...threshold, enabled: checked });
                          }
                        }}
                      />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <Label className="text-xs text-gray-500">Min Safe</Label>
                        <Input
                          type="number"
                          value={currentThreshold.min_safe || ''}
                          onChange={(e) => {
                            const value = parseFloat(e.target.value);
                            if (existing) {
                              updateThresholdMutation.mutate({
                                id: existing.id,
                                data: { ...existing, min_safe: value }
                              });
                            }
                          }}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-gray-500">Max Safe</Label>
                        <Input
                          type="number"
                          value={currentThreshold.max_safe || ''}
                          onChange={(e) => {
                            const value = parseFloat(e.target.value);
                            if (existing) {
                              updateThresholdMutation.mutate({
                                id: existing.id,
                                data: { ...existing, max_safe: value }
                              });
                            }
                          }}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-gray-500">Warning</Label>
                        <Input
                          type="number"
                          value={currentThreshold.warning_threshold || ''}
                          className="mt-1"
                          disabled
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-gray-500">Critical</Label>
                        <Input
                          type="number"
                          value={currentThreshold.critical_threshold || ''}
                          className="mt-1"
                          disabled
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}