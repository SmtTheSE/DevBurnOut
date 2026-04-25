"use client";

import { CLASSES, COEFS, FEATURES, FEATURE_CORRELATIONS } from "@/lib/ml/coefficients";
import { Bar, BarChart, CartesianGrid, Cell, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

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
  const corrData = Object.entries(FEATURE_CORRELATIONS)
    .map(([feature, corr]) => ({ feature, corr, abs: Math.abs(corr) }))
    .sort((a, b) => b.abs - a.abs);

  const coefData = FEATURES.map((feature, i) => ({
    feature,
    Low:    Number(COEFS[0][i].toFixed(3)),
    Medium: Number(COEFS[1][i].toFixed(3)),
    High:   Number(COEFS[2][i].toFixed(3)),
  }));

  const stressIdx = FEATURES.indexOf("stress_level");
  const stressLowCoef = COEFS[0][stressIdx];
  const stressHighCoef = COEFS[2][stressIdx];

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
          Standardized logistic regression coefficients · which signals drive each class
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
          Standardized Coefficients per Class
        </h3>
        <div style={{ height: "340px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={coefData} margin={{ top: 4, right: 16, left: 0, bottom: 60 }}>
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
                formatter={(value) => Number(value).toFixed(3)}
              />
              <Legend wrapperStyle={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem" }} />
              <Bar dataKey="Low" fill="var(--low)" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Medium" fill="var(--medium)" radius={[3, 3, 0, 0]} />
              <Bar dataKey="High" fill="var(--high)" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p style={{
          fontFamily: "var(--font-body)",
          fontSize: "0.8125rem",
          color: "var(--text-muted)",
          marginTop: "1rem",
          lineHeight: 1.55,
        }}>
          Bars above zero push the prediction toward that class; bars below zero push away. {CLASSES.length}-class
          multinomial LR; values are coefficients on standardized features.
        </p>
      </div>

      <div className="card animate-fade-up-delay-2">
        <h3 style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 700,
          fontSize: "0.9375rem",
          color: "var(--text)",
          marginBottom: "1.5rem",
        }}>
          Pearson Correlation with Burnout (all 11 features)
        </h3>
        <div style={{ height: "320px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={corrData} margin={{ top: 4, right: 16, left: 0, bottom: 60 }}>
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
                domain={[-1, 1]}
              />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.03)" }}
                formatter={(value) => Number(value).toFixed(3)} />
              <Bar dataKey="corr" radius={[3, 3, 0, 0]}>
                {corrData.map((c) => (
                  <Cell key={c.feature} fill={Math.abs(c.corr) < 0.05 ? "var(--text-muted)" : c.corr >= 0 ? "var(--accent)" : "var(--low)"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card animate-fade-up-delay-3">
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
            {
              label: "Primary driver",
              text: `stress_level dominates: coefficient ${stressHighCoef.toFixed(2)} for the High class and ${stressLowCoef.toFixed(2)} for Low. Every other feature contributes |coef| < 0.5.`,
            },
            {
              label: "Workload cluster",
              text: "daily_work_hours, screen_time, and bugs_per_day form a secondary positive driver group. Note that daily_work_hours and screen_time correlate at r=0.93, so their individual coefficients are partly distributed across each other.",
            },
            {
              label: "Protective factors",
              text: "sleep_hours and exercise_hours have negative High-class coefficients — higher values reduce predicted risk.",
            },
            {
              label: "Noise features",
              text: "age, experience_years, and commits_per_day were excluded from the model because their target correlations were below ±0.03 (statistical noise).",
            },
            {
              label: "Causality caveat",
              text: "These signals are correlates, not causes. Acting on them is reasonable risk mitigation, not deterministic intervention.",
            },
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
              <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
