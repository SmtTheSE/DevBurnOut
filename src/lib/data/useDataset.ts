"use client";

import { useEffect, useState } from "react";
import { DeveloperRecord } from "@/types";
import { getDataset } from "./dataStore";

export function useDataset() {
  const [rows, setRows] = useState<DeveloperRecord[]>([]);
  const [totalRows, setTotalRows] = useState(0);
  const [droppedRows, setDroppedRows] = useState(0);
  const [nullsPerColumn, setNullsPerColumn] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getDataset()
      .then((data) => {
        if (!mounted) return;
        setRows(data.rows);
        setTotalRows(data.totalRows);
        setDroppedRows(data.droppedRows);
        setNullsPerColumn(data.nullsPerColumn);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return { rows, totalRows, droppedRows, nullsPerColumn, loading };
}
