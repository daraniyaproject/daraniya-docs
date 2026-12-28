# ᗪᗩᖇᗩᑎᎥƳᗩ — مجموعه مستندات و پژوهش‌ها

Four-volume documentation portal for the ᗪᗩᖇᗩᑎᎥƳᗩ four-engine architecture (Engine 1 `stage40.3`, Engine 2 `v1.3`, Engine 3 `v1.3`, Engine 4 `v1.2`), plus the interactive Engine 1 clustering dashboard covering the 1,828-trade `stage40.2` study. The refreshed four-engine portfolio printed a simple uncompounded return of `+391.86%` with profit factor `1.65` over the common 2025–2026 window.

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
- `src/data/web_data.json` — all 1,828 trades from the `stage40.2` clustering study plus PCA centroids
- `src/data/vol3_charts_data.json` — Volume 3 interactive chart data for the `stage40.3` refresh (schema keys such as `E1_stage40_2_10ch` are preserved for the frontend)
- `src/data/results.json` — verified Train/OOS metrics for K-Means and GMM
