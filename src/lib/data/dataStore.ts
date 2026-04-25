import { DatasetLoadResult, loadDataset } from "./parseCSV";
import { summarizeDataset } from "./statistics";

let cache: DatasetLoadResult | null = null;

export async function getDataset(): Promise<DatasetLoadResult> {
  if (cache) return cache;
  cache = await loadDataset();
  return cache;
}

export async function getDatasetSummary() {
  const data = await getDataset();
  return summarizeDataset(data);
}
