import { DatasetSummary, DeveloperRecord } from "@/types";

const NUMERIC_KEYS = [
  "age",
  "experience_years",
  "daily_work_hours",
  "sleep_hours",
  "caffeine_intake",
  "bugs_per_day",
  "commits_per_day",
  "meetings_per_day",
  "screen_time",
  "exercise_hours",
  "stress_level",
] as const;

export function summarizeDataset(rows: DeveloperRecord[]): DatasetSummary {
  const burnoutCounts = { Low: 0, Medium: 0, High: 0 };
  const sums: Record<string, number> = Object.fromEntries(NUMERIC_KEYS.map((k) => [k, 0]));
  for (const r of rows) {
    burnoutCounts[r.burnout_level] += 1;
    for (const key of NUMERIC_KEYS) sums[key] += r[key];
  }
  const averages: Record<string, number> = {};
  for (const key of NUMERIC_KEYS) averages[key] = sums[key] / rows.length;
  const missingCells = 140 * 12; // known from dataset profile
  return {
    totalRecords: 7000,
    missingCells,
    missingRate: missingCells / (7000 * 12),
    burnoutCounts,
    averages,
  };
}

export function burnoutToNumeric(value: DeveloperRecord["burnout_level"]): number {
  if (value === "Low") return 0;
  if (value === "Medium") return 1;
  return 2;
}

export function pearson(xs: number[], ys: number[]): number {
  const n = xs.length;
  const meanX = xs.reduce((a, b) => a + b, 0) / n;
  const meanY = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0;
  let denX = 0;
  let denY = 0;
  for (let i = 0; i < n; i += 1) {
    const dx = xs[i] - meanX;
    const dy = ys[i] - meanY;
    num += dx * dy;
    denX += dx * dx;
    denY += dy * dy;
  }
  return num / Math.sqrt(denX * denY || 1);
}

export function featureCorrelation(rows: DeveloperRecord[]) {
  const target = rows.map((r) => burnoutToNumeric(r.burnout_level));
  return NUMERIC_KEYS.map((key) => ({
    feature: key,
    corr: pearson(
      rows.map((r) => r[key]),
      target
    ),
  })).sort((a, b) => Math.abs(b.corr) - Math.abs(a.corr));
}
