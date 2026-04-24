import Papa from "papaparse";
import { DeveloperRecord } from "@/types";

const FIELDS = [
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

export async function loadDataset(): Promise<DeveloperRecord[]> {
  const res = await fetch("/data/developer_burnout_dataset_7000.csv");
  const csvText = await res.text();
  const parsed = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  const rows: DeveloperRecord[] = [];
  for (const raw of parsed.data) {
    if (!raw.burnout_level) continue;
    const numeric = {} as Record<(typeof FIELDS)[number], number>;
    let valid = true;
    for (const field of FIELDS) {
      const value = Number(raw[field]);
      if (!Number.isFinite(value)) {
        valid = false;
        break;
      }
      numeric[field] = value;
    }
    if (!valid) continue;
    if (!["Low", "Medium", "High"].includes(raw.burnout_level)) continue;
    rows.push({
      ...numeric,
      burnout_level: raw.burnout_level as DeveloperRecord["burnout_level"],
    });
  }
  return rows;
}
