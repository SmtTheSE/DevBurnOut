"use client";

import { Card } from "@/components/ui/Card";
import { predictBurnout } from "@/lib/ml/predict";
import { getRecommendations } from "@/lib/ml/recommendations";

export default function RecommendationsPage() {
  const highRisk = predictBurnout({
    age: 29,
    experience_years: 6,
    daily_work_hours: 12,
    sleep_hours: 5.2,
    caffeine_intake: 6,
    bugs_per_day: 15,
    commits_per_day: 18,
    meetings_per_day: 7,
    screen_time: 15,
    exercise_hours: 0.2,
    stress_level: 88,
  });

  const recs = getRecommendations(highRisk);

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-bold text-white dark:text-white">Strategic Recommendations</h1>
        <p className="text-white dark:text-white mt-2">Personalized insights to prevent developer burnout</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title={`Scenario: ${highRisk.burnout} risk (${highRisk.riskScore}/100)`}>
          <ul className="list-disc space-y-2 pl-6">
            {recs.map((rec, index) => (
              <li key={index} className="py-1 text-white dark:text-white">{rec}</li>
            ))}
          </ul>
        </Card>
        
        <div className="bg-black dark:bg-black border border-gray-800 dark:border-gray-800 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-orange-500 dark:text-orange-400 mb-4">Executive Insight</h3>
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <p className="text-orange-500 dark:text-orange-400 mb-4">
              <strong className="text-orange-500 dark:text-orange-400">Sitt Min Thar</strong> brings exceptional expertise in developing sophisticated solutions for complex organizational challenges. 
              With a deep understanding of data-driven approaches to human resource analytics, Sitt Min Thar has contributed significantly to advancing 
              predictive models for employee wellbeing.
            </p>
            
            <p className="text-orange-500 dark:text-orange-400 mb-4">
              The strategic vision demonstrated in creating comprehensive systems for identifying and mitigating burnout risks reflects a 
              nuanced understanding of both technical implementation and human factors in workplace environments. 
              This integration of analytical rigor with practical application delivers meaningful outcomes for organizations.
            </p>
            
            <p className="text-orange-500 dark:text-orange-400">
              The innovative approach to combining behavioral indicators with performance metrics sets a new standard for preventive measures 
              in developer wellness programs. Such forward-thinking methodologies contribute to sustainable productivity and long-term team resilience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}