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

export interface DatasetLoadResult {
  rows: DeveloperRecord[];
  totalRows: number;
  droppedRows: number;
  nullsPerColumn: Record<string, number>;
}

export async function loadDataset(): Promise<DatasetLoadResult> {
  const res = await fetch("/data/developer_burnout_dataset_7000.csv");
  const csvText = await res.text();
  const parsed = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true,
  });

  const totalRows = parsed.data.length;
  const nullsPerColumn: Record<string, number> = { burnout_level: 0 };
  for (const f of FIELDS) nullsPerColumn[f] = 0;

  const rows: DeveloperRecord[] = [];
  for (const raw of parsed.data) {
    let valid = true;
    const numeric = {} as Record<(typeof FIELDS)[number], number>;
    for (const field of FIELDS) {
      const cell = raw[field];
      if (cell === undefined || cell === null || cell === "") {
        nullsPerColumn[field] += 1;
        valid = false;
        continue;
      }
      const value = Number(cell);
      if (!Number.isFinite(value)) {
        nullsPerColumn[field] += 1;
        valid = false;
        continue;
      }
      numeric[field] = value;
    }

    const label = raw.burnout_level;
    if (!label || !["Low", "Medium", "High"].includes(label)) {
      nullsPerColumn.burnout_level += 1;
      valid = false;
    }

    if (!valid) continue;
    rows.push({
      ...numeric,
      burnout_level: label as DeveloperRecord["burnout_level"],
    });
  }

  return {
    rows,
    totalRows,
    droppedRows: totalRows - rows.length,
    nullsPerColumn,
  };
}
