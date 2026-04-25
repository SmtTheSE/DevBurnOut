import { PredictionResult } from "@/types";
import { PredictorInput } from "./predict";
import { POPULATION_MEAN } from "./coefficients";

export interface Recommendation {
  tier: "immediate" | "short-term" | "long-term";
  text: string;
}

const TIER_ORDER: Record<Recommendation["tier"], number> = {
  immediate: 0,
  "short-term": 1,
  "long-term": 2,
};

function baseRecommendations(prediction: PredictionResult): Recommendation[] {
  if (prediction.burnout === "High") {
    return [
      { tier: "immediate", text: "Cap workday below 9 hours for at least the next 2 weeks." },
      { tier: "immediate", text: "Block two no-meeting deep-work periods per week." },
      { tier: "short-term", text: "Reduce bug-queue pressure with triage and ownership rotation." },
      { tier: "long-term", text: "Team-wide stress check-ins and capacity planning." },
    ];
  }
  if (prediction.burnout === "Medium") {
    return [
      { tier: "immediate", text: "Stabilise the daily schedule and avoid late-night spillover." },
      { tier: "short-term", text: "Improve sleep consistency and reduce high-caffeine days." },
      { tier: "long-term", text: "Track stress trends monthly and adjust sprint load accordingly." },
    ];
  }
  return [
    { tier: "immediate", text: "Maintain current habits with weekly self-check-ins." },
    { tier: "short-term", text: "Protect sleep and exercise routines during crunch periods." },
    { tier: "long-term", text: "Share healthy work patterns across the team." },
  ];
}

function fmt(n: number, digits = 1) {
  return n.toFixed(digits);
}

function driverRecommendations(input: PredictorInput): Recommendation[] {
  const recs: Recommendation[] = [];
  const sleep = input.sleep_hours;
  const work = input.daily_work_hours;
  const stress = input.stress_level;
  const exercise = input.exercise_hours;
  const screen = input.screen_time;
  const meetings = input.meetings_per_day;
  const caffeine = input.caffeine_intake;

  if (stress > 75) {
    recs.push({
      tier: "immediate",
      text: `Stress is ${fmt(stress, 0)}/100 — within the High-burnout median band (~83). Schedule a wellbeing check-in this week.`,
    });
  }
  if (sleep < 6) {
    recs.push({
      tier: "immediate",
      text: `Sleep is ${fmt(sleep)}h, below the dataset mean of ${fmt(POPULATION_MEAN.sleep_hours)}h. Aim for at least 7h for two weeks.`,
    });
  }
  if (work > 10) {
    recs.push({
      tier: "immediate",
      text: `Daily work is ${fmt(work)}h — above the High-class average (11.1h). Cap at 9h on at least 3 days/week.`,
    });
  }
  if (exercise < 0.5) {
    recs.push({
      tier: "short-term",
      text: `Exercise is ${fmt(exercise)}h/day. Add a 30-minute walk or workout 3× per week.`,
    });
  }
  if (screen > 13) {
    recs.push({
      tier: "short-term",
      text: `Screen time ${fmt(screen)}h is in the top quartile. Schedule two off-screen breaks per workday.`,
    });
  }
  if (meetings > 6) {
    recs.push({
      tier: "short-term",
      text: `Meetings/day ${fmt(meetings, 0)} is above the High-class mean. Audit recurring meetings; aim to remove one per week.`,
    });
  }
  if (caffeine > 5) {
    recs.push({
      tier: "long-term",
      text: `Caffeine ${fmt(caffeine, 0)} cups/day. Consider tapering to <4 cups for sleep-quality recovery.`,
    });
  }

  return recs;
}

export function getRecommendations(
  prediction: PredictionResult,
  input?: PredictorInput
): Recommendation[] {
  const all = [...baseRecommendations(prediction), ...(input ? driverRecommendations(input) : [])];
  return all.sort((a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier]);
}
