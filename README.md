# ᗪᗩᖇᗩᑎᎥƳᗩ — مجموعه مستندات و پژوهش‌ها

Four-volume documentation portal for the DARANIYA four-engine architecture, plus the interactive Engine 1 clustering dashboard covering all 1,828 live trades.

Live site: [https://daraniyaproject.github.io/daraniya-docs/](https://daraniyaproject.github.io/daraniya-docs/)

Hash routes (`#home`, `#vol-1` … `#vol-4`, `#dashboard`) work on GitHub Pages without server rewrites.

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

- `src/data/DARANIYA_4Engines_Simple_Guide.md` — Volume 1
- `src/data/DARANIYA_4Engines_Logic_Guide.md` — Volume 2
- `src/data/DARANIYA_4Engines_Performance_Report.md` — Volume 3
- `src/data/DARANIYA_Engine1_Clustering_Guide.md` — Volume 4
- `src/assets/` — volume infographics, imported through Vite so the Pages base path resolves
- `src/data/web_data.json` — all 1,828 real trades plus PCA centroids
- `src/data/results.json` — verified Train/OOS metrics for K-Means and GMM
