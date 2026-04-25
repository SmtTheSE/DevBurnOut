"use client";

import { POPULATION_MEDIAN, MODEL_PERFORMANCE, FEATURES } from "@/lib/ml/coefficients";
import { predictBurnout, PredictorFeature, PredictorInput } from "@/lib/ml/predict";
import { setPrediction } from "@/lib/state/predictionStore";
import { useEffect, useMemo, useState } from "react";

const FIELDS: PredictorFeature[] = [...FEATURES] as PredictorFeature[];

const initialInput = (): PredictorInput => ({
  daily_work_hours: POPULATION_MEDIAN.daily_work_hours,
  sleep_hours: POPULATION_MEDIAN.sleep_hours,
  caffeine_intake: POPULATION_MEDIAN.caffeine_intake,
  bugs_per_day: POPULATION_MEDIAN.bugs_per_day,
  meetings_per_day: POPULATION_MEDIAN.meetings_per_day,
  screen_time: POPULATION_MEDIAN.screen_time,
  exercise_hours: POPULATION_MEDIAN.exercise_hours,
  stress_level: POPULATION_MEDIAN.stress_level,
});

const FIELD_META: Record<PredictorFeature, { label: string; min: number; max: number; step: number; suffix?: string }> = {
  daily_work_hours: { label: "Daily Work Hours", min: 0, max: 16, step: 0.1, suffix: "h" },
  sleep_hours:      { label: "Sleep Hours", min: 0, max: 12, step: 0.1, suffix: "h" },
  caffeine_intake:  { label: "Caffeine Intake", min: 0, max: 12, step: 1, suffix: " cups" },
  bugs_per_day:     { label: "Bugs per Day", min: 0, max: 30, step: 1 },
  meetings_per_day: { label: "Meetings per Day", min: 0, max: 12, step: 1 },
  screen_time:      { label: "Screen Time", min: 0, max: 18, step: 0.1, suffix: "h" },
  exercise_hours:   { label: "Exercise Hours", min: 0, max: 4, step: 0.1, suffix: "h" },
  stress_level:     { label: "Stress Level", min: 0, max: 100, step: 1, suffix: "/100" },
};

const LEVEL_COLOR: Record<string, string> = {
  Low:    "var(--low)",
  Medium: "var(--medium)",
  High:   "var(--high)",
};

const LEVEL_SOFT: Record<string, string> = {
  Low:    "var(--low-soft)",
  Medium: "var(--medium-soft)",
  High:   "var(--high-soft)",
};

export default function PredictorPage() {
  const [form, setForm] = useState<PredictorInput>(initialInput());
  const prediction = useMemo(() => predictBurnout(form), [form]);

  useEffect(() => {
    setPrediction(form, prediction);
  }, [form, prediction]);

  const levelColor = LEVEL_COLOR[prediction.burnout] ?? "var(--accent)";
  const levelSoft  = LEVEL_SOFT[prediction.burnout]  ?? "var(--accent-soft)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

      <div className="animate-fade-up">
        <h1 style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 800,
          fontSize: "clamp(1.5rem, 4vw, 2rem)",
          color: "var(--text)",
          letterSpacing: "-0.02em",
          marginBottom: "0.375rem",
        }}>
          Risk Predictor
        </h1>
        <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Logistic-regression model trained on 5,490 complete-case rows ·{" "}
          <span className="mono" style={{ color: "var(--text)" }}>
            {(MODEL_PERFORMANCE.logisticRegression.accuracy * 100).toFixed(2)}%
          </span>{" "}
          test accuracy
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
        gap: "1rem",
        alignItems: "start",
      }}>

        <div className="card animate-fade-up-delay-1">
          <h3 style={{
            fontFamily: "var(--font-syne)",
            fontWeight: 700,
            fontSize: "0.9375rem",
            color: "var(--text)",
            marginBottom: "1.25rem",
          }}>
            Input Features
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {FIELDS.map((key) => {
              const meta = FIELD_META[key];
              const value = form[key];
              return (
                <label key={key} style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                  <span style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6875rem",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                  }}>
                    <span>{meta.label}</span>
                    <span style={{ color: "var(--text)" }}>{value}{meta.suffix ?? ""}</span>
                  </span>
                  <input
                    type="range"
                    min={meta.min}
                    max={meta.max}
                    step={meta.step}
                    value={value}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, [key]: Number(e.target.value) }))
                    }
                  />
                </label>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

          <div className="card animate-fade-up-delay-2" style={{
            background: levelSoft,
            border: `1px solid ${levelColor}30`,
          }}>
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              marginBottom: "0.75rem",
            }}>
              Predicted Burnout Level
            </div>
            <div style={{
              fontFamily: "var(--font-syne)",
              fontWeight: 800,
              fontSize: "2.5rem",
              color: levelColor,
              lineHeight: 1,
              marginBottom: "0.625rem",
              letterSpacing: "-0.02em",
            }}>
              {prediction.burnout}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span style={{ fontFamily: "var(--font-body)", fontSize: "0.875rem", color: "var(--text-muted)" }}>
                Risk Score:
              </span>
              <span className="mono" style={{ fontSize: "1.125rem", fontWeight: 600, color: levelColor }}>
                {prediction.riskScore}/100
              </span>
            </div>
          </div>

          <div className="card animate-fade-up-delay-3">
            <h3 style={{
              fontFamily: "var(--font-syne)",
              fontWeight: 700,
              fontSize: "0.9375rem",
              color: "var(--text)",
              marginBottom: "1.25rem",
            }}>
              Probability Breakdown
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {Object.entries(prediction.probability).map(([level, pct]) => {
                const c = LEVEL_COLOR[level] ?? "var(--accent)";
                return (
                  <div key={level}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.375rem" }}>
                      <span style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                        color: c,
                      }}>
                        {level}
                      </span>
                      <span className="mono" style={{ fontSize: "0.875rem", fontWeight: 600, color: c }}>
                        {pct}%
                      </span>
                    </div>
                    <div style={{ height: "4px", background: "rgba(255,255,255,0.06)", borderRadius: "2px" }}>
                      <div style={{
                        height: "100%",
                        width: `${pct}%`,
                        background: c,
                        borderRadius: "2px",
                        transition: "width 400ms ease",
                      }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card">
            <h3 style={{
              fontFamily: "var(--font-syne)",
              fontWeight: 700,
              fontSize: "0.9375rem",
              color: "var(--text)",
              marginBottom: "1rem",
            }}>
              Top Drivers
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              {prediction.drivers.map((d) => {
                const isPush = d.direction === "up";
                const tagColor = isPush ? levelColor : "var(--low)";
                return (
                  <div key={d.feature} style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.75rem",
                    padding: "0.625rem 0.75rem",
                    border: "1px solid var(--border-soft)",
                    borderRadius: "var(--radius)",
                    background: "var(--surface)",
                  }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.125rem" }}>
                      <span className="mono" style={{
                        fontSize: "0.75rem",
                        color: "var(--text)",
                        fontWeight: 600,
                      }}>
                        {d.feature}
                      </span>
                      <span style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.75rem",
                        color: "var(--text-muted)",
                      }}>
                        {d.value} vs population mean {d.populationMean.toFixed(2)} ({d.delta >= 0 ? "+" : ""}{d.delta})
                      </span>
                    </div>
                    <span className="mono" style={{
                      fontSize: "0.6875rem",
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: tagColor,
                    }}>
                      {isPush ? "↑ pushes " : "↓ pushes away from "}{prediction.burnout}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
