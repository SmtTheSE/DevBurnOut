"use client";

export default function AboutDatasetPage() {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/data/developer_burnout_dataset_7000.csv";
    link.download = "developer_burnout_dataset_7000.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="container-shell py-12">
      <h1 style={{ fontFamily: "var(--font-syne)", fontWeight: 800, fontSize: "2rem", color: "var(--text)", marginBottom: "1rem" }}>
        About the Dataset
      </h1>
      <p style={{ color: "var(--text-muted)", marginBottom: "0.75rem", lineHeight: 1.7 }}>
        7,000 developer records with 11 numeric features and one categorical target{" "}
        (<code style={{ color: "var(--accent)", fontFamily: "var(--font-mono)" }}>burnout_level</code>: Low, Medium, High).
      </p>
      <p style={{ color: "var(--text-muted)", marginBottom: "0.75rem", lineHeight: 1.7 }}>
        Missingness: ~140 rows per column (~2%), likely row-wise aligned.
      </p>
      <p style={{ color: "var(--text-muted)", marginBottom: "2rem", lineHeight: 1.7 }}>
        Features include: age, experience years, daily work hours, sleep hours, caffeine intake,
        bugs per day, commits per day, meetings per day, screen time, exercise hours, and stress level.
      </p>
      <button
        onClick={handleDownload}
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
          transition: "opacity 150ms ease",
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "0.85")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.opacity = "1")}
      >
        ⬇ Download Dataset CSV
      </button>
    </main>
  );
}