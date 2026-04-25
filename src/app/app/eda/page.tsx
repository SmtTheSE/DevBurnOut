"use client";

import { featureCorrelation, perClassMeans, summarizeDataset } from "@/lib/data/statistics";
import { useDataset } from "@/lib/data/useDataset";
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

const HIGHLIGHT_FEATURES = ["stress_level", "daily_work_hours", "screen_time", "sleep_hours"] as const;

const LEVEL_COLOR: Record<string, string> = {
  Low:    "var(--low)",
  Medium: "var(--medium)",
  High:   "var(--high)",
};

export default function EdaPage() {
  const data = useDataset();

  if (data.loading) {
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
          Loading EDA…
        </div>
      </div>
    );
  }

  const summary = summarizeDataset(data);
  const corr = featureCorrelation(data.rows).slice(0, 8);
  const means = perClassMeans(data.rows);

  const classMeansData = HIGHLIGHT_FEATURES.map((feature) => ({
    feature,
    Low: Number(means.Low[feature].toFixed(2)),
    Medium: Number(means.Medium[feature].toFixed(2)),
    High: Number(means.High[feature].toFixed(2)),
  }));

  const topCorr = corr[0];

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
          EDA &amp; Data Quality
        </h1>
        <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Exploratory analysis of {summary.completeRecords.toLocaleString()} complete-case rows
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "1rem",
      }}>
        <div className="card animate-fade-up-delay-1">
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "0.625rem",
          }}>
            Class Balance
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
            {(["High", "Medium", "Low"] as const).map((level) => {
              const count = summary.burnoutCounts[level];
              const pct = (count / summary.completeRecords) * 100;
              return (
                <div key={level} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8125rem",
                }}>
                  <span style={{ color: LEVEL_COLOR[level], fontWeight: 600 }}>{level}</span>
                  <span className="mono" style={{ color: "var(--text)" }}>
                    {count.toLocaleString()} · {pct.toFixed(1)}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card animate-fade-up-delay-2">
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "0.625rem",
          }}>
            Missing Pattern
          </div>
          <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.55 }}>
            <span className="mono" style={{ color: "var(--text)" }}>
              {summary.droppedRecords.toLocaleString()}
            </span>
            {" "}rows dropped of{" "}
            <span className="mono" style={{ color: "var(--text)" }}>
              {summary.totalRecords.toLocaleString()}
            </span>
            . Each column has{" "}
            <span className="mono" style={{ color: "var(--text)" }}>
              {Object.values(summary.nullsPerColumn).filter((n) => n > 0)[0] ?? 0}
            </span>
            {" "}nulls — row-aligned.
          </p>
        </div>

        <div className="card animate-fade-up-delay-3">
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "0.625rem",
          }}>
            Top Signal
          </div>
          <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.55 }}>
            <span className="mono" style={{ color: "var(--text)" }}>{topCorr?.feature}</span> dominates with{" "}
            <span className="mono" style={{ color: "var(--text)" }}>r = {topCorr?.corr.toFixed(3)}</span>{" "}
            against the burnout target.
          </p>
        </div>
      </div>

      <div className="card">
        <h3 style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 700,
          fontSize: "0.9375rem",
          color: "var(--text)",
          marginBottom: "1.5rem",
        }}>
          Per-Class Means · Top 4 Discriminative Features
        </h3>
        <div style={{ height: "320px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={classMeansData} margin={{ top: 4, right: 16, left: 0, bottom: 30 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis
                dataKey="feature"
                tick={{ fill: "var(--text-muted)", fontSize: 11, fontFamily: "var(--font-mono)" }}
                axisLine={{ stroke: "var(--border)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "var(--text-muted)", fontSize: 11, fontFamily: "var(--font-mono)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
              <Legend wrapperStyle={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)" }} />
              <Bar dataKey="Low" fill="var(--low)" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Medium" fill="var(--medium)" radius={[3, 3, 0, 0]} />
              <Bar dataKey="High" fill="var(--high)" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 700,
          fontSize: "0.9375rem",
          color: "var(--text)",
          marginBottom: "1.5rem",
        }}>
          Feature Correlation with Burnout
        </h3>
        <div style={{ height: "340px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={corr} margin={{ top: 4, right: 16, left: 0, bottom: 60 }}>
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
              <Bar dataKey="corr" radius={[4, 4, 0, 0]}>
                {corr.map((c) => (
                  <Cell key={c.feature} fill={c.corr >= 0 ? "var(--accent)" : "var(--low)"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
