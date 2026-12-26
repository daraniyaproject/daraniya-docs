import { useMemo, useState, type MouseEvent, type PointerEvent } from "react";
import {
  MONTHLY_BY_SERIES,
  SERIES,
  formatMonthLabel,
  type SeriesId,
} from "../../data/performanceData";
import { fmtInt, fmtPct, fmtUsd } from "../../lib/chartFormat";
import { LOSS_COLOR, WIN_COLOR } from "../../lib/palette";
import { ChartShell } from "./ChartShell";
import { ChartTooltip } from "./ChartTooltip";

type Hover = {
  month: string;
  x: number;
  y: number;
};

export function MonthlyReturnsChart() {
  const [seriesId, setSeriesId] = useState<SeriesId>("combined");
  const [hover, setHover] = useState<Hover | null>(null);
  const series = MONTHLY_BY_SERIES[seriesId];
  const meta = SERIES.find((item) => item.id === seriesId) ?? SERIES[0];

  const chart = useMemo(() => {
    const W = 860;
    const H = 340;
    const L = 48;
    const R = 16;
    const T = 20;
    const B = 72;
    const plotW = W - L - R;
    const plotH = H - T - B;
    const values = series.months.map((point) => point.return_pct);
    const maxAbs = Math.max(...values.map((value) => Math.abs(value)), 1);
    const yMax = maxAbs * 1.18;
    const yMin = -yMax;
    const groupW = plotW / series.months.length;
    const barW = Math.min(18, groupW * 0.62);
    const sy = (value: number) => T + ((yMax - value) / (yMax - yMin)) * plotH;
    return { W, H, L, R, T, B, plotW, plotH, yMax, yMin, groupW, barW, sy };
  }, [series]);

  const hoverPoint = hover ? series.months.find((point) => point.month === hover.month) : null;

  return (
    <ChartShell kicker="Chart 2 · 2025–2026*" title="Interactive Monthly Returns">
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select monthly return series">
        {SERIES.map((item) => {
          const active = item.id === seriesId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSeriesId(item.id);
                setHover(null);
              }}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                active
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg-elev)]"
                  : "border-[var(--line-strong)] bg-[var(--bg)] text-[var(--ink-soft)] hover:text-[var(--ink)]"
              }`}
            >
              {item.pillLabel}
            </button>
          );
        })}
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink-faint)]">
            Positive / Negative Months
          </p>
          <p className="mono mt-1 text-[1.15rem] font-semibold text-[var(--ink)]">
            {fmtInt(series.positive_months)} / {fmtInt(series.negative_months)}
          </p>
          <p className="mt-1 text-[12px] text-[var(--ink-soft)]">{meta.pillLabel}</p>
        </div>
        <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink-faint)]">
            Worst Month
          </p>
          <p className="mono mt-1 text-[1.15rem] font-semibold text-[var(--ink)]">
            {formatMonthLabel(series.worst_month.month)} · {fmtPct(series.worst_month.return_pct)}
          </p>
          <p className="mt-1 text-[12px] text-[var(--ink-soft)]">Lowest monthly return in 2025–2026*</p>
        </div>
      </div>

      <div className="relative overflow-x-auto">
        <svg
          viewBox={`0 0 ${chart.W} ${chart.H}`}
          width="100%"
          role="img"
          aria-label={`Monthly returns for ${meta.pillLabel}`}
          className="min-w-[720px]"
          onPointerLeave={() => setHover(null)}
        >
          {[-1, -0.5, 0, 0.5, 1].map((tick) => {
            const value = chart.yMax * tick;
            const y = chart.sy(value);
            return (
              <g key={tick}>
                <line
                  x1={chart.L}
                  x2={chart.W - chart.R}
                  y1={y}
                  y2={y}
                  stroke={tick === 0 ? "var(--ink-soft)" : "var(--line)"}
                  strokeWidth={tick === 0 ? 1.4 : 1}
                />
                <text
                  x={chart.L - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="var(--ink-faint)"
                  fontSize={11}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {`${value.toFixed(0)}%`}
                </text>
              </g>
            );
          })}
          <text
            x={chart.W - chart.R}
            y={chart.sy(0) - 6}
            textAnchor="end"
            fill="var(--ink-soft)"
            fontSize={11}
            fontFamily="IBM Plex Mono, monospace"
          >
            0%
          </text>
          {series.months.map((point, index) => {
            const gx = chart.L + index * chart.groupW + chart.groupW / 2;
            const x = gx - chart.barW / 2;
            const yZero = chart.sy(0);
            const yVal = chart.sy(point.return_pct);
            const y = Math.min(yZero, yVal);
            const h = Math.max(Math.abs(yVal - yZero), 1);
            const positive = point.return_pct >= 0;
            return (
              <g key={point.month}>
                <rect
                  x={x}
                  y={y}
                  width={chart.barW}
                  height={h}
                  rx={2}
                  fill={positive ? WIN_COLOR : LOSS_COLOR}
                  className="cursor-pointer"
                  onPointerEnter={(event) => setHover(pointerHover(event, point.month))}
                  onPointerMove={(event) => setHover(pointerHover(event, point.month))}
                  onClick={(event) => setHover(pointerHover(event, point.month))}
                />
                <text
                  x={gx}
                  y={chart.H - 28}
                  textAnchor="end"
                  fill="var(--ink-soft)"
                  fontSize={10}
                  fontFamily="Inter, sans-serif"
                  transform={`rotate(-55 ${gx} ${chart.H - 28})`}
                >
                  {point.label}
                </text>
              </g>
            );
          })}
        </svg>
        {hover && hoverPoint ? (
          <ChartTooltip x={hover.x} y={hover.y}>
            <p className="font-semibold">{hoverPoint.label}</p>
            <p className="mono">Return {fmtPct(hoverPoint.return_pct)}</p>
            <p className="mono">{fmtUsd(hoverPoint.usd_on_2000)} on $2,000</p>
            <p className="mono">Trades {fmtInt(hoverPoint.trades)}</p>
          </ChartTooltip>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[var(--ink-soft)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-[2px]" style={{ background: WIN_COLOR }} />
          Positive month
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-[2px]" style={{ background: LOSS_COLOR }} />
          Negative month
        </span>
      </div>
    </ChartShell>
  );
}

function pointerHover(
  event: PointerEvent<SVGRectElement> | MouseEvent<SVGRectElement>,
  month: string,
): Hover {
  const svg = event.currentTarget.ownerSVGElement;
  const host = svg?.parentElement;
  if (!svg || !host) {
    return { month, x: 0, y: 0 };
  }
  const rect = host.getBoundingClientRect();
  return {
    month,
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  };
}
