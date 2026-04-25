export type BurnoutLevel = "Low" | "Medium" | "High";

export interface DeveloperRecord {
  age: number;
  experience_years: number;
  daily_work_hours: number;
  sleep_hours: number;
  caffeine_intake: number;
  bugs_per_day: number;
  commits_per_day: number;
  meetings_per_day: number;
  screen_time: number;
  exercise_hours: number;
  stress_level: number;
  burnout_level: BurnoutLevel;
}

export interface DatasetSummary {
  totalRecords: number;
  completeRecords: number;
  droppedRecords: number;
  missingCells: number;
  missingRate: number;
  nullsPerColumn: Record<string, number>;
  burnoutCounts: Record<BurnoutLevel, number>;
  averages: Record<string, number>;
}

export interface PredictionDriver {
  feature: string;
  contribution: number;
  direction: "up" | "down";
  value: number;
  populationMean: number;
  delta: number;
}

export interface PredictionResult {
  burnout: BurnoutLevel;
  probability: Record<BurnoutLevel, number>;
  riskScore: number;
  drivers: PredictionDriver[];
}
