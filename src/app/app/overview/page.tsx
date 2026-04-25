"use client";

import { summarizeDataset } from "@/lib/data/statistics";
import { useDataset } from "@/lib/data/useDataset";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const PIE_COLORS: Record<string, string> = {
  Low:    "var(--low)",
  Medium: "var(--medium)",
  High:   "var(--high)",
};

const TOOLTIP_STYLE = {
  background: "var(--surface-2)",
  border: "1px solid var(--border)",
  borderRadius: "10px",
  fontFamily: "var(--font-mono)",
  fontSize: "0.8rem",
  color: "var(--text)",
  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
};

function StatCard({ label, value, sub, accent }: { label: string; value: string; sub: string; accent?: string }) {
  return (
    <div className="card">
      <div style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.6875rem",
        fontWeight: 600,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "var(--text-muted)",
        marginBottom: "0.625rem",
      }}>
        {label}
      </div>
      <div style={{
        fontFamily: "var(--font-syne)",
        fontWeight: 800,
        fontSize: "1.875rem",
        color: accent ?? "var(--text)",
        lineHeight: 1.05,
        letterSpacing: "-0.02em",
      }}>
        {value}
      </div>
      <div style={{
        fontFamily: "var(--font-body)",
        color: "var(--text-muted)",
        fontSize: "0.8125rem",
        marginTop: "0.375rem",
      }}>
        {sub}
      </div>
    </div>
  );
}

export default function OverviewPage() {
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
          Loading dataset…
        </div>
      </div>
    );
  }

  const summary = summarizeDataset(data);
  const pieData = (Object.entries(summary.burnoutCounts) as [keyof typeof summary.burnoutCounts, number][])
    .map(([name, value]) => ({ name, value }));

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
          Analytics Dashboard
        </h1>
        <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.9rem" }}>
          {summary.completeRecords.toLocaleString()} complete-case developers analysed of{" "}
          {summary.totalRecords.toLocaleString()} raw rows
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "1rem",
      }}>
        <StatCard
          label="Complete Cases"
          value={summary.completeRecords.toLocaleString()}
          sub={`${summary.droppedRecords.toLocaleString()} rows dropped (row-aligned nulls)`}
        />
        <StatCard
          label="Missing Rate"
          value={`${(summary.missingRate * 100).toFixed(2)}%`}
          sub={`${summary.missingCells.toLocaleString()} cells across ${Object.keys(summary.nullsPerColumn).length} columns`}
        />
        <StatCard
          label="Avg Stress Level"
          value={summary.averages.stress_level.toFixed(1)}
          sub="On a scale of 0–100"
          accent="var(--medium)"
        />
        <StatCard
          label="Avg Work Hours"
          value={`${summary.averages.daily_work_hours.toFixed(1)}h`}
          sub="Daily average across all classes"
        />
      </div>

      <div className="card">
        <h3 style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 700,
          fontSize: "0.9375rem",
          color: "var(--text)",
          marginBottom: "1.25rem",
        }}>
          Burnout Distribution
        </h3>
        <div style={{ height: "320px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={2}
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(1)}%`}
                stroke="var(--bg)"
              >
                {pieData.map((d) => <Cell key={d.name} fill={PIE_COLORS[d.name] ?? "var(--accent)"} />)}
              </Pie>
              <Tooltip
                formatter={(value) => [Number(value).toLocaleString(), "Count"]}
                contentStyle={TOOLTIP_STYLE}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "1rem",
      }}>
        <div className="card">
          <h3 style={{
            fontFamily: "var(--font-syne)",
            fontWeight: 700,
            fontSize: "0.9375rem",
            color: "var(--text)",
            marginBottom: "1rem",
          }}>
            Average Risk Factors
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {[
              ["daily_work_hours", "h"],
              ["sleep_hours", "h"],
              ["screen_time", "h"],
              ["stress_level", "/100"],
              ["bugs_per_day", ""],
            ].map(([key, suffix]) => (
              <div key={key} style={{
                display: "flex",
                justifyContent: "space-between",
                paddingBottom: "0.5rem",
                borderBottom: "1px solid var(--border-soft)",
                fontFamily: "var(--font-body)",
                fontSize: "0.875rem",
              }}>
                <span style={{ color: "var(--text-muted)", textTransform: "capitalize" }}>
                  {key.replace(/_/g, " ")}
                </span>
                <span className="mono" style={{ color: "var(--text)", fontWeight: 600 }}>
                  {summary.averages[key].toFixed(2)}{suffix}
                </span>
              </div>
            ))}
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
            At-Risk Developers
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
            {(["High", "Medium", "Low"] as const).map((level) => {
              const count = summary.burnoutCounts[level];
              const pct = (count / summary.completeRecords) * 100;
              return (
                <div key={level} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.625rem 0.875rem",
                  borderRadius: "var(--radius)",
                  background: `var(--${level.toLowerCase()}-soft)`,
                  border: `1px solid ${PIE_COLORS[level]}30`,
                }}>
                  <span style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: PIE_COLORS[level],
                  }}>
                    {level} Risk
                  </span>
                  <span className="mono" style={{ fontWeight: 600, color: PIE_COLORS[level] }}>
                    {count.toLocaleString()} · {pct.toFixed(1)}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
