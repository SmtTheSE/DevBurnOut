import { BurnoutLevel, PredictionDriver, PredictionResult } from "@/types";
import {
  CLASSES,
  COEFS,
  FEATURES,
  INTERCEPTS,
  POPULATION_MEAN,
  SCALER_MEAN,
  SCALER_SCALE,
} from "./coefficients";

export interface PredictorInput {
  daily_work_hours: number;
  sleep_hours: number;
  caffeine_intake: number;
  bugs_per_day: number;
  meetings_per_day: number;
  screen_time: number;
  exercise_hours: number;
  stress_level: number;
}

export type PredictorFeature = keyof PredictorInput;

function softmax(logits: number[]): number[] {
  const max = Math.max(...logits);
  const exp = logits.map((l) => Math.exp(l - max));
  const sum = exp.reduce((a, b) => a + b, 0);
  return exp.map((e) => e / sum);
}

export function predictBurnout(input: PredictorInput): PredictionResult {
  const z = FEATURES.map((feature, i) => {
    const value = input[feature as PredictorFeature];
    return (value - SCALER_MEAN[i]) / SCALER_SCALE[i];
  });

  const logits = INTERCEPTS.map((intercept, classIdx) => {
    let sum = intercept;
    for (let i = 0; i < FEATURES.length; i += 1) {
      sum += COEFS[classIdx][i] * z[i];
    }
    return sum;
  });

  const probs = softmax(logits);

  let argmax = 0;
  for (let i = 1; i < probs.length; i += 1) if (probs[i] > probs[argmax]) argmax = i;
  const burnout = CLASSES[argmax] as BurnoutLevel;

  const probability: Record<BurnoutLevel, number> = {
    Low: Number((probs[0] * 100).toFixed(1)),
    Medium: Number((probs[1] * 100).toFixed(1)),
    High: Number((probs[2] * 100).toFixed(1)),
  };

  const riskScore = Number((probs[2] * 100 + probs[1] * 50).toFixed(1));

  const contributions: PredictionDriver[] = FEATURES.map((feature, i) => {
    const coef = COEFS[argmax][i];
    const contribution = coef * z[i];
    const value = input[feature as PredictorFeature];
    const populationMean = POPULATION_MEAN[feature] ?? SCALER_MEAN[i];
    return {
      feature,
      contribution,
      direction: contribution >= 0 ? "up" : "down",
      value,
      populationMean,
      delta: Number((value - populationMean).toFixed(2)),
    };
  });

  contributions.sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution));
  const drivers = contributions.slice(0, 3);

  return { burnout, probability, riskScore, drivers };
}

export const PREDICTOR_FEATURES = FEATURES;
