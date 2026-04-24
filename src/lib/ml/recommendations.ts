import { PredictionResult } from "@/types";

export function getRecommendations(prediction: PredictionResult): string[] {
  if (prediction.burnout === "High") {
    return [
      "Immediate: cap workday below 9 hours for at least 2 weeks.",
      "Immediate: block two no-meeting deep-work periods each week.",
      "Short-term: reduce bug queue pressure with triage and ownership rotation.",
      "Long-term: team-wide stress check-ins and capacity planning.",
    ];
  }
  if (prediction.burnout === "Medium") {
    return [
      "Immediate: stabilize daily workload and avoid late-night spillover.",
      "Short-term: improve sleep consistency and reduce high-caffeine days.",
      "Long-term: track stress trends monthly and adjust sprint load.",
    ];
  }
  return [
    "Maintain current habits with weekly monitoring.",
    "Protect sleep and exercise routines during crunch periods.",
    "Share healthy work patterns across the team.",
  ];
}
