"use client";

import { predictBurnout } from "@/lib/ml/predict";
import { useMemo, useState } from "react";

const initial = {
  age: 30,
  experience_years: 8,
  daily_work_hours: 9,
  sleep_hours: 6.5,
  caffeine_intake: 3,
  bugs_per_day: 9,
  commits_per_day: 14,
  meetings_per_day: 4,
  screen_time: 11,
  exercise_hours: 0.8,
  stress_level: 60,
};

const LABELS: Record<string, string> = {
  age:              "Age",
  experience_years: "Experience (years)",
  daily_work_hours: "Daily Work Hours",
  sleep_hours:      "Sleep Hours",
  caffeine_intake:  "Caffeine Intake (cups)",
  bugs_per_day:     "Bugs per Day",
  commits_per_day:  "Commits per Day",
  meetings_per_day: "Meetings per Day",
  screen_time:      "Screen Time (hours)",
  exercise_hours:   "Exercise Hours",
  stress_level:     "Stress Level (0–100)",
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
  const [form, setForm] = useState(initial);
  const prediction = useMemo(() => predictBurnout(form), [form]);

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
          Risk Predictor Tool
        </h1>
        <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Adjust developer metrics below to compute a burnout risk prediction
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
        gap: "1rem",
        alignItems: "start",
      }}>

        {/* Input form */}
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
            {Object.entries(form).map(([key, value]) => (
              <label key={key} style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                <span style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                }}>
                  {LABELS[key] ?? key}
                </span>
                <input
                  type="number"
                  value={value}
                  step="0.1"
                  onChange={(e) => setForm((prev) => ({ ...prev, [key]: Number(e.target.value) }))}
                />
              </label>
            ))}
          </div>
        </div>

        {/* Prediction output */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

          {/* Main verdict */}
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

          {/* Probability breakdown */}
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

        </div>
      </div>
    </div>
  );
}
