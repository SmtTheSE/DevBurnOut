import { DATASET_STATS, MODEL_PERFORMANCE, TRAINED_AT } from "@/lib/ml/coefficients";

const STEPS = [
  {
    label: "Ingest",
    text: "Stream the raw CSV (7,000 rows × 12 columns) client-side via PapaParse with header inference.",
  },
  {
    label: "Validate",
    text: "Reject rows where any feature or the target is missing/non-numeric. The dataset has row-aligned nulls — entire rows tend to be null at once — so complete-case filtering is the natural strategy.",
  },
  {
    label: "Profile",
    text: `${DATASET_STATS.completeRows.toLocaleString()} of ${DATASET_STATS.totalRows.toLocaleString()} rows survive (${((DATASET_STATS.completeRows / DATASET_STATS.totalRows) * 100).toFixed(1)}%). Class balance: Low ${DATASET_STATS.classCounts.Low}, Medium ${DATASET_STATS.classCounts.Medium}, High ${DATASET_STATS.classCounts.High}.`,
  },
  {
    label: "Standardise",
    text: "Subtract per-feature mean, divide by per-feature std on the training partition only — no leakage. Eight features used; age, experience_years, and commits_per_day excluded for |r| < 0.03 with the target.",
  },
  {
    label: "Train",
    text: `Multinomial logistic regression (max_iter=2000, random_state=42) on the 80% training partition. Test accuracy ${(MODEL_PERFORMANCE.logisticRegression.accuracy * 100).toFixed(2)}%, weighted F1 ${(MODEL_PERFORMANCE.logisticRegression.f1 * 100).toFixed(2)}%.`,
  },
  {
    label: "Ship",
    text: "Coefficients + scaler are baked into the JS bundle as constants. The browser standardises → computes logits → applies softmax. Zero runtime training cost; deterministic, reproducible predictions.",
  },
  {
    label: "Explain",
    text: "Driver attribution computes coefficient × standardised value for the predicted class and ranks features by absolute contribution. Top 3 are surfaced in the predictor and report.",
  },
];

const LIMITATIONS = [
  "Synthetic dataset: The Random Forest baseline reaches 100% accuracy, indicating a near-deterministic generation rule. Real-world data would not be this clean.",
  "Cross-sectional snapshot: No time-series signal — the model captures static risk, not trajectories.",
  "Stress-level dominance: stress_level alone explains most class separation. The model is an early-warning system, not a multi-factor diagnostic.",
  "Correlation ≠ causation: Outputs are decision support, not medical or HR judgement.",
];

export default function MethodologyPage() {
  return (
    <main className="container-shell" style={{ padding: "3rem 0 5rem" }}>
      <div style={{ maxWidth: "780px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "2rem" }}>

        <header>
          <h1 style={{
            fontFamily: "var(--font-syne)",
            fontWeight: 800,
            fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
            color: "var(--text)",
            letterSpacing: "-0.02em",
            marginBottom: "0.5rem",
          }}>
            Methodology
          </h1>
          <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.9375rem", lineHeight: 1.6 }}>
            How a single CSV becomes a calibrated, interpretable risk classifier in the browser. Last trained{" "}
            <span className="mono" style={{ color: "var(--text)" }}>{TRAINED_AT}</span>.
          </p>
        </header>

        <section className="card">
          <h2 style={{
            fontFamily: "var(--font-syne)",
            fontWeight: 700,
            fontSize: "1.0625rem",
            color: "var(--text)",
            marginBottom: "1.25rem",
          }}>
            Pipeline
          </h2>
          <ol style={{ display: "flex", flexDirection: "column", gap: "0.875rem", listStyle: "none", padding: 0, margin: 0 }}>
            {STEPS.map((step, i) => (
              <li key={step.label} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <span className="mono" style={{
                  fontSize: "0.6875rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "var(--accent)",
                  background: "var(--accent-soft)",
                  border: "1px solid rgba(255,107,53,0.2)",
                  borderRadius: "999px",
                  padding: "0.25rem 0.625rem",
                  minWidth: "2.25rem",
                  textAlign: "center",
                  flexShrink: 0,
                }}>
                  0{i + 1}
                </span>
                <div>
                  <div style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6875rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "var(--text)",
                    marginBottom: "0.25rem",
                  }}>
                    {step.label}
                  </div>
                  <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.65, margin: 0 }}>
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="card">
          <h2 style={{
            fontFamily: "var(--font-syne)",
            fontWeight: 700,
            fontSize: "1.0625rem",
            color: "var(--text)",
            marginBottom: "1.25rem",
          }}>
            Limitations
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
            {LIMITATIONS.map((text, i) => (
              <div key={i} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                <span style={{
                  width: "4px", height: "4px", borderRadius: "50%",
                  background: "var(--medium)",
                  flexShrink: 0,
                  marginTop: "0.5rem",
                }} />
                <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.65, margin: 0 }}>
                  {text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
