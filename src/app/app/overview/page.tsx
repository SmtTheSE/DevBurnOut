"use client";

import { Card } from "@/components/ui/Card";
import { useDataset } from "@/lib/data/useDataset";
import { summarizeDataset } from "@/lib/data/statistics";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#22c55e", "#f59e0b", "#ef4444"]; // green, amber, red

export default function OverviewPage() {
  const { rows, loading } = useDataset();
  if (loading) return <p className="text-white dark:text-white animate-pulse py-20 text-center">Loading dataset...</p>;
  const summary = summarizeDataset(rows);
  const chartData = Object.entries(summary.burnoutCounts).map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white dark:text-white">Analytics Dashboard</h1>
        <p className="text-white dark:text-white mt-2">Analysis of 7,000+ developer records with risk assessment</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Records">
          <p className="text-3xl font-bold text-white dark:text-white">{summary.totalRecords}</p>
          <p className="text-white dark:text-white text-sm mt-1">Developers analyzed</p>
        </Card>
        <Card title="Missing Rate">
          <p className="text-3xl font-bold text-white dark:text-white">{(summary.missingRate * 100).toFixed(2)}%</p>
          <p className="text-white dark:text-white text-sm mt-1">Data completeness</p>
        </Card>
        <Card title="Avg Stress Level">
          <p className="text-3xl font-bold text-white dark:text-white">{summary.averages.stress_level.toFixed(1)}</p>
          <p className="text-white dark:text-white text-sm mt-1">On a scale of 1-10</p>
        </Card>
        <Card title="Avg Work Hours">
          <p className="text-3xl font-bold text-white dark:text-white">{summary.averages.daily_work_hours.toFixed(1)}</p>
          <p className="text-white dark:text-white text-sm mt-1">Daily average</p>
        </Card>
      </div>
      
      <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white dark:text-white mb-6">Burnout Distribution</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie 
                data={chartData} 
                dataKey="value" 
                nameKey="name" 
                cx="50%" 
                cy="50%" 
                innerRadius={60} 
                outerRadius={100} 
                paddingAngle={2}
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
              >
                {chartData.map((_, idx) => <Cell key={idx} fill={COLORS[idx]} />)}
              </Pie>
              <Tooltip 
                formatter={(value) => [`${value}`, 'Count']}
                contentStyle={{ 
                  backgroundColor: 'rgb(30, 41, 59)', 
                  borderColor: 'rgb(51, 65, 85)',
                  borderRadius: '0.5rem',
                  color: 'white'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Risk Factors Overview">
          <ul className="space-y-3">
            {Object.entries(summary.averages).slice(0, 5).map(([key, value]) => (
              <li key={key} className="flex justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
                <span className="text-white dark:text-white capitalize">{key.replace(/_/g, ' ')}</span>
                <span className="text-white dark:text-white">{typeof value === 'number' ? value.toFixed(2) : value}</span>
              </li>
            ))}
          </ul>
        </Card>
        
        <Card title="At-Risk Developers">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
              <span className="text-white dark:text-white">High Risk</span>
              <span className="text-white dark:text-white font-bold" style={{ color: '#ef4444' }}>
                {summary.burnoutCounts.High || 0} devs
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)' }}>
              <span className="text-white dark:text-white">Medium Risk</span>
              <span className="text-white dark:text-white font-bold" style={{ color: '#f59e0b' }}>
                {summary.burnoutCounts.Medium || 0} devs
              </span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)' }}>
              <span className="text-white dark:text-white">Low Risk</span>
              <span className="text-white dark:text-white font-bold" style={{ color: '#22c55e' }}>
                {summary.burnoutCounts.Low || 0} devs
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}