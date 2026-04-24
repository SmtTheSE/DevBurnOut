import { BurnoutLevel, PredictionResult } from "@/types";

export interface PredictorInput {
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
}

const clamp = (x: number, min = 0, max = 1) => Math.max(min, Math.min(max, x));

export function predictBurnout(input: PredictorInput): PredictionResult {
  const risk =
    0.48 * (input.stress_level / 100) +
    0.16 * clamp((input.daily_work_hours - 6) / 8) +
    0.12 * clamp(input.screen_time / 18) +
    0.1 * clamp(input.bugs_per_day / 20) +
    0.06 * clamp(input.meetings_per_day / 10) +
    0.04 * clamp(input.caffeine_intake / 7) -
    0.06 * clamp(input.sleep_hours / 9) -
    0.04 * clamp(input.exercise_hours / 2);

  const score = clamp((risk + 0.1) / 1.15);
  const low = clamp(1 - score * 1.35);
  const high = clamp((score - 0.45) * 1.9);
  const medium = clamp(1 - low - high);

  let burnout: BurnoutLevel = "Medium";
  if (high >= medium && high >= low) burnout = "High";
  if (low >= medium && low >= high) burnout = "Low";

  const drivers: string[] = [];
  if (input.stress_level > 70) drivers.push("stress_level");
  if (input.daily_work_hours > 10) drivers.push("daily_work_hours");
  if (input.sleep_hours < 6) drivers.push("sleep_hours");
  if (input.screen_time > 13) drivers.push("screen_time");
  if (input.exercise_hours < 0.5) drivers.push("exercise_hours");

  return {
    burnout,
    riskScore: Number((score * 100).toFixed(1)),
    probability: {
      Low: Number((low * 100).toFixed(1)),
      Medium: Number((medium * 100).toFixed(1)),
      High: Number((high * 100).toFixed(1)),
    },
    drivers,
  };
}
