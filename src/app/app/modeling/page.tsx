import { DATASET_STATS, MODEL_PERFORMANCE, TRAINED_AT } from "@/lib/ml/coefficients";

const ROWS = [
  { model: "Logistic Regression", perf: MODEL_PERFORMANCE.logisticRegression, note: "Production-shipped predictor — interpretable, deterministic." },
  { model: "Random Forest (300 trees)", perf: MODEL_PERFORMANCE.randomForest, note: "Reaches 100%; reflects synthetic dataset structure, not real-world ceiling." },
  { model: "Gradient Boosting", perf: MODEL_PERFORMANCE.gradientBoosting, note: "Near-deterministic boundary; validates LR is not under-fitting." },
];

export default function ModelingPage() {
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
          Modeling Lab
        </h1>
        <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Three-way classification benchmarks · trained {TRAINED_AT} on{" "}
          <span className="mono" style={{ color: "var(--text)" }}>{DATASET_STATS.completeRows.toLocaleString()}</span>{" "}
          complete-case rows
        </p>
      </div>

      <div className="card animate-fade-up-delay-1">
        <h3 style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 700,
          fontSize: "0.9375rem",
          color: "var(--text)",
          marginBottom: "1.25rem",
        }}>
          Model Comparison
        </h3>
        <table>
          <thead>
            <tr>
              <th style={{ textAlign: "left" }}>Model</th>
              <th style={{ textAlign: "right" }}>Test Accuracy</th>
              <th style={{ textAlign: "right" }}>Weighted F1</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((m) => (
              <tr key={m.model}>
                <td style={{ fontFamily: "var(--font-body)", color: "var(--text)" }}>{m.model}</td>
                <td className="mono" style={{ textAlign: "right", color: "var(--low)", fontWeight: 600 }}>
                  {(m.perf.accuracy * 100).toFixed(2)}%
                </td>
                <td className="mono" style={{ textAlign: "right", color: "var(--low)", fontWeight: 600 }}>
                  {(m.perf.f1 * 100).toFixed(2)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          marginTop: "1.25rem",
          paddingTop: "1rem",
          borderTop: "1px solid var(--border-soft)",
        }}>
          {ROWS.map((m) => (
            <div key={m.model} style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.8125rem",
              color: "var(--text-muted)",
              lineHeight: 1.55,
            }}>
              <span className="mono" style={{ color: "var(--text)", marginRight: "0.5rem" }}>
                {m.model.split(" ")[0]}:
              </span>
              {m.note}
            </div>
          ))}
        </div>
      </div>

      <div className="card animate-fade-up-delay-2">
        <h3 style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 700,
          fontSize: "0.9375rem",
          color: "var(--text)",
          marginBottom: "1.25rem",
        }}>
          Methodology
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
          {[
            "Stratified 80 / 20 train-test split (random_state=42).",
            "StandardScaler fit on the training partition only — no leakage.",
            "Eight features used; age, experience_years, and commits_per_day excluded (|r| < 0.03 with target).",
            "Complete-case filtering: 1,510 of 7,000 rows dropped due to row-aligned missingness.",
            "Random Forest 100% accuracy is a dataset signal, not an overfitting artefact — confirmed by the 99.9% Gradient Boosting score and the near-linear LR decision boundary.",
          ].map((note, i) => (
            <div key={i} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
              <span style={{
                width: "4px", height: "4px", borderRadius: "50%",
                background: "var(--accent)",
                flexShrink: 0,
                marginTop: "0.5rem",
              }} />
              <p style={{ fontFamily: "var(--font-body)", color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.65 }}>
                {note}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
