"use client";

import { useEffect, useState } from "react";
import { DeveloperRecord } from "@/types";
import { getDataset } from "./dataStore";

export function useDataset() {
  const [rows, setRows] = useState<DeveloperRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getDataset()
      .then((data) => {
        if (mounted) setRows(data);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { rows, loading };
}
