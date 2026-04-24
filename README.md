# DevBurnout Insight Pro

Static, data-science-focused web app for developer burnout analysis and prediction.

## Features

- Landing page with product positioning and CTAs
- App shell with pages: `overview`, `eda`, `modeling`, `explainability`, `predictor`, `recommendations`, `report`
- CSV-based analytics from `public/data/developer_burnout_dataset_7000.csv`
- Interactive predictor with explainable risk output
- JSON report export + print-friendly report view
- Static export ready (Vercel, Netlify, GitHub Pages)

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build and Type Check

```bash
npm run build
npx tsc --noEmit
```

## Static Deployment

This app is configured with `output: "export"`.

- Vercel: import repo and deploy (static output supported)
- Netlify: publish directory `.next` (Next plugin) or use static export flow
- GitHub Pages: use a workflow to deploy exported files from build artifacts

## Dataset

- Source file: `public/data/developer_burnout_dataset_7000.csv`
- Columns include workload, sleep, caffeine, bugs, meetings, screen time, exercise, stress, and `burnout_level`
