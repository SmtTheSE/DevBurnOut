"use client";

import Link from "next/link";
import { MODEL_PERFORMANCE, TRAINED_AT } from "@/lib/ml/coefficients";
import { getRecommendations } from "@/lib/ml/recommendations";
import { usePrediction } from "@/lib/state/predictionStore";

export default function ReportPage() {
  const stored = usePrediction();

  if (!stored) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        <div>
          <h1 style={{
            fontFamily: "var(--font-syne)",
            fontWeight: 800,
            fontSize: "clamp(1.5rem, 4vw, 2rem)",
            color: "var(--text)",
            marginBottom: "0.375rem",
          }}>
            Report
          </h1>
          <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.9rem" }}>
            Export your prediction as JSON or print a summary
          </p>
        </div>
        <div className="card" style={{ textAlign: "center", padding: "3rem 1.5rem" }}>
          <p style={{
            fontFamily: "var(--font-body)",
            color: "var(--text-muted)",
            fontSize: "0.9375rem",
            marginBottom: "1.25rem",
          }}>
            Run the predictor first to generate report data.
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

  const { input, prediction, updatedAt } = stored;
  const report = {
    generatedAt: new Date().toISOString(),
    inputUpdatedAt: new Date(updatedAt).toISOString(),
    input,
    prediction,
    recommendations: getRecommendations(prediction, input),
    model: {
      kind: "MultinomialLogisticRegression",
      trainedAt: TRAINED_AT,
      testAccuracy: MODEL_PERFORMANCE.logisticRegression.accuracy,
      testF1: MODEL_PERFORMANCE.logisticRegression.f1,
    },
  };

  const download = () => {
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "burnout-report.json";
    a.click();
    URL.revokeObjectURL(url);
  };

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
          Report
        </h1>
        <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Export your latest prediction · last updated{" "}
          <span className="mono" style={{ color: "var(--text)" }}>
            {new Date(updatedAt).toLocaleString()}
          </span>
        </p>
      </div>

      <div className="card animate-fade-up-delay-1">
        <h3 style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 700,
          fontSize: "0.9375rem",
          color: "var(--text)",
          marginBottom: "1rem",
        }}>
          Export
        </h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          <button
            onClick={download}
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: "0.875rem",
              padding: "0.625rem 1.25rem",
              background: "var(--accent)",
              color: "#fff",
              border: "none",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
            }}
          >
            ⬇ Download JSON
          </button>
          <button
            onClick={() => window.print()}
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: "0.875rem",
              padding: "0.625rem 1.25rem",
              background: "transparent",
              color: "var(--text)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
            }}
          >
            🖨 Print
          </button>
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
          Report Payload
        </h3>
        <pre className="mono" style={{
          margin: 0,
          padding: "1rem",
          background: "var(--surface)",
          border: "1px solid var(--border-soft)",
          borderRadius: "var(--radius)",
          fontSize: "0.75rem",
          color: "var(--text-muted)",
          overflow: "auto",
          maxHeight: "480px",
          lineHeight: 1.55,
        }}>
{JSON.stringify(report, null, 2)}
        </pre>
      </div>
    </div>
  );
}
