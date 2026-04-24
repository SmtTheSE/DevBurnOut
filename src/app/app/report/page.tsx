"use client";

import { Card } from "@/components/ui/Card";
import { predictBurnout } from "@/lib/ml/predict";

export default function ReportPage() {
  const report = {
    generatedAt: new Date().toISOString(),
    samplePrediction: predictBurnout({
      age: 32,
      experience_years: 10,
      daily_work_hours: 10.4,
      sleep_hours: 6.1,
      caffeine_intake: 4,
      bugs_per_day: 10,
      commits_per_day: 15,
      meetings_per_day: 5,
      screen_time: 12.2,
      exercise_hours: 0.6,
      stress_level: 72,
    }),
  };

  const download = () => {
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "burnout-report.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white dark:text-white">DevBurnout Analysis Showcase App</h1>
      <Card title="Export Summary">
        <div className="flex flex-wrap gap-3">
          <button onClick={download} className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">
            Download JSON
          </button>
          <button onClick={() => window.print()} className="rounded-lg border border-slate-300 px-4 py-2 text-white dark:text-white">
            Print Report
          </button>
        </div>
        <pre className="mt-4 overflow-auto rounded-lg bg-slate-900 p-4 text-xs text-white">
          {JSON.stringify(report, null, 2)}
        </pre>
      </Card>
    </div>
  );
}