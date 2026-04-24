"use client";


import { featureCorrelation } from "@/lib/data/statistics";
import { useDataset } from "@/lib/data/useDataset";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const TOOLTIP_STYLE = {
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  borderRadius: "10px",
  fontFamily: "var(--font-mono)",
  fontSize: "0.8rem",
  color: "var(--text)",
  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
};

export default function ExplainabilityPage() {
  const { rows, loading } = useDataset();

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "6rem 0" }}>
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.75rem",
          fontFamily: "var(--font-mono)",
          fontSize: "0.8125rem",
          color: "var(--text-muted)",
        }}>
          <span style={{
            width: "8px", height: "8px",
            borderRadius: "50%",
            background: "var(--accent)",
            animation: "pulse-slow 1.5s ease-in-out infinite",
          }} />
          Loading explainability…
        </div>
      </div>
    );
  }

  const top = featureCorrelation(rows)
    .slice(0, 6)
    .map((x) => ({ ...x, abs: Math.abs(x.corr) }));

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
          Explainability Center
        </h1>
        <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Feature importance via correlation proxy — which signals drive burnout risk
        </p>
      </div>

      <div className="card animate-fade-up-delay-1">
        <h3 style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 700,
          fontSize: "0.9375rem",
          color: "var(--text)",
          marginBottom: "1.5rem",
        }}>
          Global Feature Importance (Correlation Proxy)
        </h3>
        <div style={{ height: "300px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={top} margin={{ top: 4, right: 16, left: 0, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey="feature"
                interval={0}
                angle={-25}
                textAnchor="end"
                tick={{ fill: "var(--text-muted)", fontSize: 11, fontFamily: "var(--font-mono)" }}
                axisLine={{ stroke: "var(--border)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "var(--text-muted)", fontSize: 11, fontFamily: "var(--font-mono)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                cursor={{ fill: "rgba(255,255,255,0.03)" }}
              />
              <Bar dataKey="abs" fill="var(--medium)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card animate-fade-up-delay-2">
        <h3 style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 700,
          fontSize: "0.9375rem",
          color: "var(--text)",
          marginBottom: "1rem",
        }}>
          Interpretation
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {[
            { label: "Primary driver", text: "stress_level is the dominant predictor, with the highest absolute correlation to burnout classification." },
            { label: "Workload signals", text: "daily_work_hours, screen_time, and meetings_per_day form a cluster of secondary risk amplifiers." },
            { label: "Protective factors", text: "sleep_hours and exercise_hours trend inversely with burnout — higher values associate with lower risk." },
            { label: "Causality caveat", text: "These signals are predictive correlates, not causal drivers. Intervening on them requires holistic context." },
          ].map(({ label, text }) => (
            <div key={label} style={{
              background: "var(--surface)",
              border: "1px solid var(--border-soft)",
              borderRadius: "var(--radius)",
              padding: "0.875rem 1rem",
            }}>
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.6875rem",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: "0.375rem",
              }}>
                {label}
              </div>
              <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.6 }}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
