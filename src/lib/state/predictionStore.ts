"use client";

import { useSyncExternalStore } from "react";
import { PredictionResult } from "@/types";
import { PredictorInput } from "@/lib/ml/predict";

interface StoredPrediction {
  input: PredictorInput;
  prediction: PredictionResult;
  updatedAt: number;
}

const STORAGE_KEY = "devburnout-prediction-v1";

let memory: StoredPrediction | null = null;
const listeners = new Set<() => void>();

function readFromStorage(): StoredPrediction | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredPrediction;
  } catch {
    return null;
  }
}

let hydrated = false;
function ensureHydrated() {
  if (hydrated || typeof window === "undefined") return;
  memory = readFromStorage();
  hydrated = true;
}

export function setPrediction(input: PredictorInput, prediction: PredictionResult) {
  memory = { input, prediction, updatedAt: Date.now() };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memory));
    } catch {
      /* quota / private mode — keep in-memory only */
    }
  }
  listeners.forEach((l) => l());
}

export function clearPrediction() {
  memory = null;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  ensureHydrated();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): StoredPrediction | null {
  ensureHydrated();
  return memory;
}

function getServerSnapshot(): StoredPrediction | null {
  return null;
}

export function usePrediction(): StoredPrediction | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
