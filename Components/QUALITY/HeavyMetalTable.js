import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Radiation } from "lucide-react";

export default function HeavyMetalsTable({ reading }) {
  const metals = [
    { name: 'Lead', value: reading?.lead_ppb, limit: 15, unit: 'ppb' },
    { name: 'Arsenic', value: reading?.arsenic_ppb, limit: 10, unit: 'ppb' },
    { name: 'Mercury', value: reading?.mercury_ppb, limit: 2, unit: 'ppb' },
    { name: 'Cadmium', value: reading?.cadmium_ppb, limit: 5, unit: 'ppb' },
  ];

  return (
    <Card className="border-0 shadow-xl shadow-purple-500/10 bg-gradient-to-br from-white to-purple-50/20 backdrop-blur-sm">
      <CardHeader className="border-b border-purple-100/50">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Radiation className="w-5 h-5 text-purple-500" />
          Heavy Metals Detection
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        {reading ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Metal</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Limit</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {metals.map((metal) => {
                const value = metal.value || 0;
                const isSafe = value <= metal.limit;
                
                return (
                  <TableRow key={metal.name}>
                    <TableCell className="font-medium">{metal.name}</TableCell>
                    <TableCell>{value.toFixed(2)} {metal.unit}</TableCell>
                    <TableCell className="text-gray-500">{metal.limit} {metal.unit}</TableCell>
                    <TableCell>
                      <Badge 
                        variant="secondary"
                        className={isSafe 
                          ? 'bg-emerald-100 text-emerald-700 border-emerald-200' 
                          : 'bg-red-100 text-red-700 border-red-200'
                        }
                      >
                        {isSafe ? 'Safe' : 'High'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        ) : (
          <div className="text-center text-gray-500 py-8">
            <Radiation className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No metal detection data</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}