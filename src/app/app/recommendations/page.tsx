"use client";

import Link from "next/link";
import { getRecommendations } from "@/lib/ml/recommendations";
import { usePrediction } from "@/lib/state/predictionStore";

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

const TIER_LABEL: Record<string, string> = {
  immediate: "Immediate",
  "short-term": "Short-term",
  "long-term": "Long-term",
};

export default function RecommendationsPage() {
  const stored = usePrediction();

  if (!stored) {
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
            Recommendations
          </h1>
          <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.9rem" }}>
            Personalised guidance based on your most recent predictor input
          </p>
        </div>

        <div className="card" style={{ textAlign: "center", padding: "3rem 1.5rem" }}>
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "1rem",
          }}>
            No prediction yet
          </div>
          <p style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-muted)",
            fontSize: "0.9375rem",
            maxWidth: "420px",
            margin: "0 auto 1.5rem",
            lineHeight: 1.6,
          }}>
            Run the predictor with your own metrics to generate personalised recommendations
            calibrated to your current risk profile.
          </p>
          <Link
            href="/app/predictor"
            style={{
              display: "inline-block",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: "0.875rem",
              padding: "0.625rem 1.25rem",
              background: "var(--accent)",
              color: "#fff",
              borderRadius: "var(--radius-md)",
              textDecoration: "none",
            }}
          >
            Open Predictor →
          </Link>
        </div>
      </div>
    );
  }

  const { input, prediction } = stored;
  const recs = getRecommendations(prediction, input);
  const levelColor = LEVEL_COLOR[prediction.burnout];
  const levelSoft = LEVEL_SOFT[prediction.burnout];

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
          Recommendations
        </h1>
        <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Personalised guidance derived from your most recent predictor input
        </p>
      </div>

      <div className="card animate-fade-up-delay-1" style={{
        background: levelSoft,
        border: `1px solid ${levelColor}30`,
      }}>
        <div style={{
          display: "flex",
          alignItems: "baseline",
          gap: "1rem",
          flexWrap: "wrap",
        }}>
          <div style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6875rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}>
            Your current risk
          </div>
          <div style={{
            fontFamily: "var(--font-syne)",
            fontWeight: 800,
            fontSize: "1.75rem",
            color: levelColor,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}>
            {prediction.burnout}
          </div>
          <div className="mono" style={{ fontSize: "0.875rem", color: levelColor, fontWeight: 600 }}>
            {prediction.riskScore}/100
          </div>
        </div>
        <div style={{
          marginTop: "0.875rem",
          fontFamily: "var(--font-body)",
          color: "var(--text-muted)",
          fontSize: "0.8125rem",
        }}>
          Top drivers:{" "}
          {prediction.drivers.map((d, i) => (
            <span key={d.feature} className="mono">
              {d.feature}{i < prediction.drivers.length - 1 ? ", " : ""}
            </span>
          ))}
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
          Action Plan
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
          {recs.map((rec, i) => (
            <div key={i} style={{
              display: "flex",
              gap: "0.875rem",
              alignItems: "flex-start",
              padding: "0.75rem 0.875rem",
              border: "1px solid var(--border-soft)",
              borderRadius: "var(--radius)",
              background: "var(--surface)",
            }}>
              <span className="mono" style={{
                fontSize: "0.625rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--accent)",
                padding: "0.25rem 0.5rem",
                background: "var(--accent-soft)",
                border: "1px solid rgba(255,107,53,0.2)",
                borderRadius: "999px",
                flexShrink: 0,
              }}>
                {TIER_LABEL[rec.tier]}
              </span>
              <p style={{
                fontFamily: "var(--font-body)",
                color: "var(--text)",
                fontSize: "0.875rem",
                lineHeight: 1.6,
                margin: 0,
              }}>
                {rec.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
