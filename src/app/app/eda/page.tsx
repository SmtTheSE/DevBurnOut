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

export default function EdaPage() {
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
          Loading EDA…
        </div>
      </div>
    );
  }

  const corr = featureCorrelation(rows).slice(0, 8);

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
          Exploratory analysis of the 7,000-row developer burnout dataset
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "1rem",
      }}>
        {[
          { title: "Missing Pattern",  body: "Each feature has exactly 140 missing values (~2%). Rows with nulls tend to be null across all columns simultaneously." },
          { title: "Class Balance",    body: "Medium risk dominates the distribution. Low and High classes are still substantial for reliable three-way classification." },
          { title: "Signal Note",      body: "Stress level and workload features drive most variance. Sleep and exercise trend as protective factors." },
        ].map(({ title, body }, i) => (
          <div key={title} className={`card animate-fade-up-delay-${i + 1}`}>
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6875rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "0.625rem",
            }}>
              {title}
            </div>
            <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.6 }}>
              {body}
            </p>
          </div>
        ))}
      </div>

      <div className="card animate-fade-up-delay-2">
        <h3 style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 700,
          fontSize: "0.9375rem",
          color: "var(--text)",
          marginBottom: "1.5rem",
        }}>
          Top Feature Correlation with Burnout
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
              />
              <Tooltip
                contentStyle={TOOLTIP_STYLE}
                cursor={{ fill: "rgba(255,255,255,0.03)" }}
              />
              <Bar dataKey="corr" fill="var(--accent)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
}
