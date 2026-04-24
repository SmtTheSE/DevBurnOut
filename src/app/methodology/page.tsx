export default function MethodologyPage() {
  return (
    <main className="container-shell py-12">
      <h1 className="text-3xl font-bold text-white">Methodology</h1>
      <div className="mt-6 space-y-4 text-white">
        <p>Pipeline: CSV parsing, quality checks, exploratory diagnostics, model benchmarking, explainability, and recommendations.</p>
        <p>Data preparation includes robust handling of the known 2% missingness pattern via median imputation.</p>
        <p>Prediction outputs are decision-support signals, not medical diagnosis.</p>
      </div>
    </main>
  );
}