

const models = [
  { model: "Logistic Regression", accuracy: 0.902, f1: 0.897 },
  { model: "Random Forest",       accuracy: 0.992, f1: 0.992 },
  { model: "Gradient Boosting",   accuracy: 0.964, f1: 0.962 },
];

const notes = [
  "Stratified train/test split with class-aware validation.",
  "Median imputation for numeric missing values.",
  "Interpretable feature importance used for action recommendations.",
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
          Three-way burnout classification — model accuracy &amp; methodology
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
              <th style={{ textAlign: "right" }}>Accuracy</th>
              <th style={{ textAlign: "right" }}>Weighted F1</th>
            </tr>
          </thead>
          <tbody>
            {models.map((m) => (
              <tr key={m.model}>
                <td style={{ fontFamily: "var(--font-body)", color: "var(--text)" }}>{m.model}</td>
                <td className="mono" style={{ textAlign: "right", color: "var(--low)", fontWeight: 600 }}>
                  {(m.accuracy * 100).toFixed(1)}%
                </td>
                <td className="mono" style={{ textAlign: "right", color: "var(--low)", fontWeight: 600 }}>
                  {(m.f1 * 100).toFixed(1)}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card animate-fade-up-delay-2">
        <h3 style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 700,
          fontSize: "0.9375rem",
          color: "var(--text)",
          marginBottom: "1.25rem",
        }}>
          Methodological Notes
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
          {notes.map((note, i) => (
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
