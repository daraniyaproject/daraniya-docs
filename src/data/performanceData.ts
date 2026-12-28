import raw from "./vol3_charts_data.json";

export type WindowId = "3M" | "6M" | "1Y" | "2Y";
export type SeriesId = "combined" | "e1" | "e2" | "e3" | "e4";
export type EngineId = "e1" | "e2" | "e3" | "e4";

export type EngineKey =
  | "PORTFOLIO_4E_23ch"
  | "E1_stage40_2_10ch"
  | "E2_v1_2_4ch_DXYgated"
  | "E3_v1_2_4ch"
  | "E4_v1_1_5ch_swapfree";

export type WindowKey =
  | "3M_Oct_Dec_2026"
  | "6M_Jul_Dec_2026"
  | "1Y_2026"
  | "2Y_Common_2025_2026";

export type WindowMetrics = {
  trades: number;
  wins: number;
  losses: number;
  win_rate_pct: number;
  net_return_pct: number;
  net_usd_on_2000: number;
  net_chart_r: number;
  net_port_r: number;
  profit_factor: number;
  expectancy_chart_r: number;
  expectancy_pct: number;
  avg_win_chart_r: number;
  avg_loss_chart_r: number;
  payoff_ratio: number;
  max_dd_pct: number;
  max_dd_usd_on_2000: number;
  max_dd_chart_r: number;
  max_dd_port_r: number;
  first_exit_date: string;
  last_exit_date: string;
};

export type MonthPoint = {
  month: string;
  label: string;
  return_pct: number;
  usd_on_2000: number;
  trades: number;
};

export type MonthExtreme = {
  month: string;
  return_pct: number;
};

export type MonthlySeries = {
  total_months: number;
  positive_months: number;
  negative_months: number;
  flat_zero_trade_months: number;
  has_negative_month: boolean;
  negative_month_list: MonthExtreme[];
  best_month: MonthExtreme;
  worst_month: MonthExtreme;
  months: MonthPoint[];
};

export type CoverageBlock = {
  total_trades: number;
  first_entry: string;
  last_exit: string;
};

export type WindowSummary = {
  id: WindowId;
  key: WindowKey;
  buttonLabel: string;
  rangeLabel: string;
  sourceLabel: string;
  metrics: WindowMetrics;
  positiveMonths: number;
  negativeMonths: number;
};

export type SeriesMeta = {
  id: SeriesId;
  key: EngineKey;
  pillLabel: string;
  shortLabel: string;
  chartCount: number;
};

export type EngineHistory = {
  id: EngineId;
  key: EngineKey;
  label: string;
  chartCount: number;
  coverage: CoverageBlock;
  metrics: WindowMetrics;
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const BASE_CAPITAL_USD = raw.base_capital_usd;

export const SERIES: SeriesMeta[] = [
  {
    id: "combined",
    key: "PORTFOLIO_4E_23ch",
    pillLabel: "Combined (23 Charts)",
    shortLabel: "Combined",
    chartCount: 23,
  },
  {
    id: "e1",
    key: "E1_stage40_2_10ch",
    pillLabel: "Engine 1 · stage40.3 (10)",
    shortLabel: "Engine 1",
    chartCount: 10,
  },
  {
    id: "e2",
    key: "E2_v1_2_4ch_DXYgated",
    pillLabel: "Engine 2 · v1.3 (4)",
    shortLabel: "Engine 2",
    chartCount: 4,
  },
  {
    id: "e3",
    key: "E3_v1_2_4ch",
    pillLabel: "Engine 3 · v1.3 (4)",
    shortLabel: "Engine 3",
    chartCount: 4,
  },
  {
    id: "e4",
    key: "E4_v1_1_5ch_swapfree",
    pillLabel: "Engine 4 · v1.2 (5)",
    shortLabel: "Engine 4",
    chartCount: 5,
  },
];

export const ENGINE_SERIES = SERIES.filter((item): item is SeriesMeta & { id: EngineId } => item.id !== "combined");

const WINDOW_DEFS: {
  id: WindowId;
  key: WindowKey;
  buttonLabel: string;
  rangeLabel: string;
  monthStart: string;
  monthEnd: string;
}[] = [
  {
    id: "3M",
    key: "3M_Oct_Dec_2026",
    buttonLabel: "3M (Oct–Dec 2026*)",
    rangeLabel: "Oct–Dec 2026*",
    monthStart: "2026-10",
    monthEnd: "2026-12",
  },
  {
    id: "6M",
    key: "6M_Jul_Dec_2026",
    buttonLabel: "6M (Jul–Dec 2026*)",
    rangeLabel: "Jul–Dec 2026*",
    monthStart: "2026-07",
    monthEnd: "2026-12",
  },
  {
    id: "1Y",
    key: "1Y_2026",
    buttonLabel: "1Y (2026*)",
    rangeLabel: "2026*",
    monthStart: "2026-01",
    monthEnd: "2026-12",
  },
  {
    id: "2Y",
    key: "2Y_Common_2025_2026",
    buttonLabel: "2Y (2025–2026*)",
    rangeLabel: "2025–2026*",
    monthStart: "2025-01",
    monthEnd: "2026-12",
  },
];

export function formatMonthLabel(month: string): string {
  const [year, mm] = month.split("-");
  const name = MONTH_NAMES[Number(mm) - 1] ?? month;
  const star = month === "2026-12" ? "*" : "";
  return `${name} ${year}${star}`;
}

function asMetrics(value: WindowMetrics): WindowMetrics {
  return value;
}

function monthPoints(key: EngineKey): MonthPoint[] {
  const block = raw.monthly_2025_2026[key];
  return Object.entries(block.months)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, point]) => ({
      month,
      label: formatMonthLabel(month),
      return_pct: point.return_pct,
      usd_on_2000: point.usd_on_2000,
      trades: point.trades,
    }));
}

function monthlySeries(key: EngineKey): MonthlySeries {
  const block = raw.monthly_2025_2026[key];
  return {
    total_months: block.total_months,
    positive_months: block.positive_months,
    negative_months: block.negative_months,
    flat_zero_trade_months: block.flat_zero_trade_months,
    has_negative_month: block.has_negative_month,
    negative_month_list: block.negative_month_list,
    best_month: block.best_month,
    worst_month: block.worst_month,
    months: monthPoints(key),
  };
}

function monthsInWindow(points: MonthPoint[], start: string, end: string): MonthPoint[] {
  return points.filter((point) => point.month >= start && point.month <= end);
}

function countSigns(points: MonthPoint[]): { positiveMonths: number; negativeMonths: number } {
  return {
    positiveMonths: points.filter((point) => point.return_pct > 0).length,
    negativeMonths: points.filter((point) => point.return_pct < 0).length,
  };
}

const PORTFOLIO_MONTHS = monthPoints("PORTFOLIO_4E_23ch");

export const WINDOWS: WindowSummary[] = WINDOW_DEFS.map((def) => {
  const metrics = asMetrics(raw.windows[def.key].engines.PORTFOLIO_4E_23ch);
  const signs = countSigns(monthsInWindow(PORTFOLIO_MONTHS, def.monthStart, def.monthEnd));
  return {
    id: def.id,
    key: def.key,
    buttonLabel: def.buttonLabel,
    rangeLabel: def.rangeLabel,
    sourceLabel: raw.windows[def.key].label,
    metrics,
    positiveMonths: signs.positiveMonths,
    negativeMonths: signs.negativeMonths,
  };
});

export const WINDOW_BY_ID: Record<WindowId, WindowSummary> = {
  "3M": WINDOWS[0],
  "6M": WINDOWS[1],
  "1Y": WINDOWS[2],
  "2Y": WINDOWS[3],
};

export const MONTHLY_BY_SERIES: Record<SeriesId, MonthlySeries> = {
  combined: monthlySeries("PORTFOLIO_4E_23ch"),
  e1: monthlySeries("E1_stage40_2_10ch"),
  e2: monthlySeries("E2_v1_2_4ch_DXYgated"),
  e3: monthlySeries("E3_v1_2_4ch"),
  e4: monthlySeries("E4_v1_1_5ch_swapfree"),
};

export const ENGINE_HISTORY: EngineHistory[] = ENGINE_SERIES.map((series) => ({
  id: series.id,
  key: series.key,
  label: series.shortLabel,
  chartCount: series.chartCount,
  coverage: {
    total_trades: raw.coverage[series.key].total_trades,
    first_entry: raw.coverage[series.key].first_entry,
    last_exit: raw.coverage[series.key].last_exit,
  },
  metrics: asMetrics(raw.full_history[series.key]),
}));

export const ALL_MONTH_KEYS = PORTFOLIO_MONTHS.map((point) => point.month);
