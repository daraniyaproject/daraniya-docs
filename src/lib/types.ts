export type TradeTuple = [
  pc1: number,
  pc2: number,
  cluster: number,
  isWin: number,
  isOos: number,
  netR: number,
  chartIdx: number,
];

export type WebData = {
  evr: [number, number];
  km4_centroids: [number, number][];
  win_centroids: [number, number][];
  loss_centroids: [number, number][];
  charts: string[];
  trades: TradeTuple[];
};

export type PeriodMetrics = {
  N: number;
  WR: number;
  PF: number;
  AvgR: number;
  NetR: number;
  NetPct: number;
  FullSLPct: number;
  Charts: number;
  start?: string;
  end?: string;
};

export type ClusterRecord = {
  cluster: number;
  profile: string[];
  train: PeriodMetrics;
  oos: PeriodMetrics;
};

export type ClusterModel = {
  K: number;
  clusters: ClusterRecord[];
};

export type ResultsData = {
  meta: {
    total_trades: number;
    cutoff_utc: string;
    train: PeriodMetrics;
    oos: PeriodMetrics;
    cluster_features: string[];
  };
  analysis1_unsupervised: {
    kmeans_optimal: ClusterModel;
    kmeans_k4: ClusterModel;
    gmm_optimal: ClusterModel;
    separate_winners_vs_losers: {
      centroid_max_cosine_sim: number[];
      centroid_min_euclidean_dist: number[];
      overall_mean_L2_shift_sigma: number;
      max_single_feature_shift: string;
      separate_gmm_oos_auc: number;
    };
  };
};

export type ViewMode = "clusters" | "outcome";
export type PeriodFilter = "all" | "oos" | "train";
export type RouteId = "home" | "dashboard" | "vol-1" | "vol-2" | "vol-3" | "vol-4";
export type ThemeMode = "light" | "dark";
