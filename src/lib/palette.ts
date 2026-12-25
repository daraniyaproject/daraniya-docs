export const CLUSTER_COLORS = ["#2563EB", "#D97706", "#7C3AED", "#0F766E"] as const;
export const CLUSTER_LABELS = ["C0", "C1", "C2", "C3"] as const;
export const CLUSTER_NAMES = [
  "C0 colored CRS",
  "C1 gray CRS",
  "C2 trend extension",
  "C3 deeper pullback",
] as const;

export const WIN_COLOR = "#16A34A";
export const LOSS_COLOR = "#DC2626";

export const FEATURE_ROWS = [
  "RSI 14, aligned",
  "Z-score 20",
  "Gray CRS candle",
  "Retracement 20",
  "STSM, aligned",
  "CRS, aligned",
  "CRS absolute",
  "Distance to 1D EMA 50",
] as const;

/** Training-set mean z-score of each feature inside K-Means clusters C0..C3. */
export const FEATURE_Z: number[][] = [
  [0.51, 0.04, 0.89, -1.19],
  [0.47, 0.28, 0.7, -1.33],
  [-0.89, 1.11, -0.78, 0.07],
  [-0.49, -0.27, -0.63, 1.3],
  [0.47, 0.33, 0.55, -1.31],
  [0.83, -0.92, 0.84, -0.29],
  [0.81, -0.87, 0.83, -0.32],
  [-0.33, 0.06, 1.01, -0.28],
];
