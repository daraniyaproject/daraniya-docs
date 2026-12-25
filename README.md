# ᗪᗩᖇᗩᑎᎥƳᗩ Engine 1 — Trade Clustering Analysis

Publication page for the Engine 1 (`stage40.2`) clustering study: 1,828 live trades across 10 charts, with an interactive dashboard and the Persian narrative guide.

Live site: [https://daraniyaproject.github.io/daraniya-docs/](https://daraniyaproject.github.io/daraniya-docs/)

## Local development

```bash
npm ci
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The Vite `base` is `/daraniya-docs/` for GitHub Pages. Pushes to `main` deploy through `.github/workflows/deploy.yml`.

## Source data

- `src/data/web_data.json` — all 1,828 real trades plus PCA centroids
- `src/data/results.json` — verified Train/OOS metrics for K-Means and GMM
- `src/data/DARANIYA_Engine1_Clustering_Guide.md` — Persian narrative companion
