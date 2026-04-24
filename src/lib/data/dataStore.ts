import { loadDataset } from "./parseCSV";
import { summarizeDataset } from "./statistics";

let cache: Awaited<ReturnType<typeof loadDataset>> | null = null;

export async function getDataset() {
  if (cache) return cache;
  cache = await loadDataset();
  return cache;
}

export async function getDatasetSummary() {
  const rows = await getDataset();
  return summarizeDataset(rows);
}
