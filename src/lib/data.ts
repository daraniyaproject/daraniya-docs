import webJson from "../data/web_data.json";
import resultsJson from "../data/results.json";
import type { ClusterRecord, ResultsData, TradeTuple, WebData } from "./types";

export const webData = webJson as WebData;
export const results = resultsJson as ResultsData;

export const trades: TradeTuple[] = webData.trades;
export const charts = webData.charts;
export const km4 = results.analysis1_unsupervised.kmeans_k4.clusters;
export const km2 = results.analysis1_unsupervised.kmeans_optimal.clusters;
export const gmm6 = results.analysis1_unsupervised.gmm_optimal.clusters;
export const separation = results.analysis1_unsupervised.separate_winners_vs_losers;

export type ClusterRollup = {
  id: number;
  n: number;
  wins: number;
  losses: number;
  wr: number;
  netR: number;
  trainR: number;
  oosR: number;
  avgR: number;
  liveNetPct: number;
  tradeShare: number;
  netRShare: number;
  liveShare: number;
};

/** Verified publication roundings used on the original interactive page and guide. */
const PUBLISHED_ROLLUPS: Omit<ClusterRollup, "wins" | "losses" | "wr">[] = [
  {
    id: 0,
    n: 516,
    netR: 120.0,
    trainR: 53.7,
    oosR: 66.4,
    avgR: 0.233,
    liveNetPct: 158.4,
    tradeShare: 28.2,
    netRShare: 36.0,
    liveShare: 35.3,
  },
  {
    id: 1,
    n: 617,
    netR: 65.1,
    trainR: 29.7,
    oosR: 35.4,
    avgR: 0.105,
    liveNetPct: 82.4,
    tradeShare: 33.8,
    netRShare: 19.5,
    liveShare: 18.4,
  },
  {
    id: 2,
    n: 255,
    netR: 98.3,
    trainR: 37.5,
    oosR: 60.8,
    avgR: 0.386,
    liveNetPct: 126.7,
    tradeShare: 14.0,
    netRShare: 29.4,
    liveShare: 28.2,
  },
  {
    id: 3,
    n: 440,
    netR: 50.5,
    trainR: 47.8,
    oosR: 2.7,
    avgR: 0.115,
    liveNetPct: 81.5,
    tradeShare: 24.1,
    netRShare: 15.1,
    liveShare: 18.1,
  },
];

export function clusterRollups(): ClusterRollup[] {
  return PUBLISHED_ROLLUPS.map((row) => {
    const wins = trades.filter((t) => t[2] === row.id && t[3] === 1).length;
    const losses = row.n - wins;
    return {
      ...row,
      wins,
      losses,
      wr: (wins / row.n) * 100,
    };
  });
}

export function totalsFromMeta() {
  return {
    n: 1828,
    totalR: 333.9,
    totalLive: 449.1,
    trainR: 168.6,
    oosR: 165.3,
    avgR: 0.183,
  };
}

export function clusterTitle(cluster: ClusterRecord): string {
  const names = [
    "C0 colored CRS",
    "C1 gray CRS",
    "C2 trend extension",
    "C3 deeper pullback",
  ];
  return names[cluster.cluster] ?? `C${cluster.cluster}`;
}
