import { BurnoutLevel, DatasetSummary, DeveloperRecord } from "@/types";
import { DatasetLoadResult } from "./parseCSV";

export const NUMERIC_KEYS = [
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

export type NumericKey = (typeof NUMERIC_KEYS)[number];

export function summarizeDataset(data: DatasetLoadResult): DatasetSummary {
  const { rows, totalRows, droppedRows, nullsPerColumn } = data;
  const burnoutCounts: Record<BurnoutLevel, number> = { Low: 0, Medium: 0, High: 0 };
  const sums = Object.fromEntries(NUMERIC_KEYS.map((k) => [k, 0])) as Record<NumericKey, number>;

  for (const r of rows) {
    burnoutCounts[r.burnout_level] += 1;
    for (const key of NUMERIC_KEYS) sums[key] += r[key];
  }

  const averages = {} as Record<NumericKey, number>;
  for (const key of NUMERIC_KEYS) averages[key] = rows.length ? sums[key] / rows.length : 0;

  const totalCells = totalRows * (NUMERIC_KEYS.length + 1);
  const missingCells = Object.values(nullsPerColumn).reduce((a, b) => a + b, 0);

  return {
    totalRecords: totalRows,
    completeRecords: rows.length,
    droppedRecords: droppedRows,
    missingCells,
    missingRate: totalCells ? missingCells / totalCells : 0,
    nullsPerColumn,
    burnoutCounts,
    averages,
  };
}

export function burnoutToNumeric(value: BurnoutLevel): number {
  if (value === "Low") return 0;
  if (value === "Medium") return 1;
  return 2;
}

export function pearson(xs: number[], ys: number[]): number {
  const n = xs.length;
  if (n === 0) return 0;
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
    corr: pearson(rows.map((r) => r[key]), target),
  })).sort((a, b) => Math.abs(b.corr) - Math.abs(a.corr));
}

export function perClassMeans(
  rows: DeveloperRecord[]
): Record<BurnoutLevel, Record<NumericKey, number>> {
  const totals: Record<BurnoutLevel, Record<NumericKey, number>> = {
    Low: Object.fromEntries(NUMERIC_KEYS.map((k) => [k, 0])) as Record<NumericKey, number>,
    Medium: Object.fromEntries(NUMERIC_KEYS.map((k) => [k, 0])) as Record<NumericKey, number>,
    High: Object.fromEntries(NUMERIC_KEYS.map((k) => [k, 0])) as Record<NumericKey, number>,
  };
  const counts: Record<BurnoutLevel, number> = { Low: 0, Medium: 0, High: 0 };

  for (const r of rows) {
    counts[r.burnout_level] += 1;
    for (const key of NUMERIC_KEYS) totals[r.burnout_level][key] += r[key];
  }

  const out: Record<BurnoutLevel, Record<NumericKey, number>> = {
    Low: {} as Record<NumericKey, number>,
    Medium: {} as Record<NumericKey, number>,
    High: {} as Record<NumericKey, number>,
  };
  for (const level of ["Low", "Medium", "High"] as const) {
    for (const key of NUMERIC_KEYS) {
      out[level][key] = counts[level] ? totals[level][key] / counts[level] : 0;
    }
  }
  return out;
}
