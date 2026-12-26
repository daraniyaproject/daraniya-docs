import { useMemo, useState, type MouseEvent, type PointerEvent } from "react";
import {
  WINDOW_BY_ID,
  WINDOWS,
  type WindowId,
} from "../../data/performanceData";
import { fmtMonthCount, fmtNum, fmtPct, fmtPf2, fmtUsd } from "../../lib/chartFormat";
import { Segmented } from "../Segmented";
import { ChartShell } from "./ChartShell";
import { ChartTooltip } from "./ChartTooltip";

const RETURN_COLOR = "#2563EB";
const DD_COLOR = "#D97706";

type Hover = {
  windowId: WindowId;
  series: "return" | "dd";
  x: number;
  y: number;
};

export function WindowPerformanceExplorer() {
  const [windowId, setWindowId] = useState<WindowId>("3M");
  const [hover, setHover] = useState<Hover | null>(null);
  const selected = WINDOW_BY_ID[windowId];

  const chart = useMemo(() => {
    const W = 720;
    const H = 320;
    const L = 54;
    const R = 48;
    const T = 24;
    const B = 52;
    const plotW = W - L - R;
    const plotH = H - T - B;
    const maxReturn = Math.max(...WINDOWS.map((item) => item.metrics.net_return_pct), 1);
    const maxDd = Math.max(...WINDOWS.map((item) => item.metrics.max_dd_pct), 1);
    const yReturnMax = maxReturn * 1.18;
    const yDdMax = maxDd * 1.28;
    const groupW = plotW / WINDOWS.length;
    const barW = Math.min(28, groupW * 0.28);
    const syReturn = (value: number) => T + ((yReturnMax - value) / yReturnMax) * plotH;
    const syDd = (value: number) => T + ((yDdMax - value) / yDdMax) * plotH;
    return { W, H, L, R, T, B, plotW, plotH, yReturnMax, yDdMax, groupW, barW, syReturn, syDd };
  }, []);

  const hoverWindow = hover ? WINDOW_BY_ID[hover.windowId] : null;

  return (
    <ChartShell kicker="Chart 1 · Combined 23 charts" title="Time-Window Performance Explorer">
      <Segmented
        value={windowId}
        onChange={setWindowId}
        ariaLabel="Select performance window"
        options={WINDOWS.map((item) => ({ value: item.id, label: item.buttonLabel }))}
      />

      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        <KpiTile
          label="Net Return"
          value={fmtPct(selected.metrics.net_return_pct)}
          detail={`${fmtUsd(selected.metrics.net_usd_on_2000)} on $2,000`}
        />
        <KpiTile label="Profit Factor" value={fmtPf2(selected.metrics.profit_factor)} detail="Gross wins / gross losses" />
        <KpiTile
          label="Max Drawdown"
          value={`${fmtNum(selected.metrics.max_dd_pct)}%`}
          detail={`${fmtUsd(-selected.metrics.max_dd_usd_on_2000)} on $2,000`}
        />
        <KpiTile
          label="Positive / Negative Months"
          value={fmtMonthCount(selected.positiveMonths, selected.negativeMonths)}
          detail={selected.rangeLabel}
        />
      </div>

      <div className="relative overflow-x-auto">
        <svg
          viewBox={`0 0 ${chart.W} ${chart.H}`}
          width="100%"
          role="img"
          aria-label="Net return and max drawdown across four time windows"
          className="min-w-[560px]"
          onPointerLeave={() => setHover(null)}
        >
          {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
            const y = chart.T + chart.plotH * (1 - tick);
            return (
              <g key={tick}>
                <line x1={chart.L} x2={chart.W - chart.R} y1={y} y2={y} stroke="var(--line)" />
                <text
                  x={chart.L - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="var(--ink-faint)"
                  fontSize={11}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {`${Math.round(chart.yReturnMax * tick)}%`}
                </text>
                <text
                  x={chart.W - chart.R + 8}
                  y={y + 4}
                  textAnchor="start"
                  fill="var(--ink-faint)"
                  fontSize={11}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {`${(chart.yDdMax * tick).toFixed(1)}%`}
                </text>
              </g>
            );
          })}
          {WINDOWS.map((item, index) => {
            const gx = chart.L + index * chart.groupW + chart.groupW / 2;
            const retH = Math.max(chart.syReturn(0) - chart.syReturn(item.metrics.net_return_pct), 1);
            const ddH = Math.max(chart.syDd(0) - chart.syDd(item.metrics.max_dd_pct), 1);
            const retX = gx - chart.barW - 3;
            const ddX = gx + 3;
            const active = item.id === windowId;
            return (
              <g key={item.id}>
                <rect
                  x={retX}
                  y={chart.syReturn(item.metrics.net_return_pct)}
                  width={chart.barW}
                  height={retH}
                  rx={3}
                  fill={RETURN_COLOR}
                  opacity={active ? 1 : 0.55}
                  className="cursor-pointer"
                  onPointerEnter={(event) =>
                    setHover(pointerHover(event, item.id, "return"))
                  }
                  onPointerMove={(event) =>
                    setHover(pointerHover(event, item.id, "return"))
                  }
                  onClick={(event) => {
                    setWindowId(item.id);
                    setHover(pointerHover(event, item.id, "return"));
                  }}
                />
                <rect
                  x={ddX}
                  y={chart.syDd(item.metrics.max_dd_pct)}
                  width={chart.barW}
                  height={ddH}
                  rx={3}
                  fill={DD_COLOR}
                  opacity={active ? 1 : 0.55}
                  className="cursor-pointer"
                  onPointerEnter={(event) => setHover(pointerHover(event, item.id, "dd"))}
                  onPointerMove={(event) => setHover(pointerHover(event, item.id, "dd"))}
                  onClick={(event) => {
                    setWindowId(item.id);
                    setHover(pointerHover(event, item.id, "dd"));
                  }}
                />
                <text
                  x={gx}
                  y={chart.H - 22}
                  textAnchor="middle"
                  fill={active ? "var(--ink)" : "var(--ink-soft)"}
                  fontSize={12}
                  fontFamily="Inter, sans-serif"
                  fontWeight={active ? 700 : 600}
                >
                  {item.id}
                </text>
              </g>
            );
          })}
          <text
            transform={`translate(14 ${chart.T + chart.plotH / 2}) rotate(-90)`}
            textAnchor="middle"
            fill="var(--ink-faint)"
            fontSize={11}
            fontFamily="Inter, sans-serif"
          >
            Net Return (%)
          </text>
          <text
            transform={`translate(${chart.W - 12} ${chart.T + chart.plotH / 2}) rotate(90)`}
            textAnchor="middle"
            fill="var(--ink-faint)"
            fontSize={11}
            fontFamily="Inter, sans-serif"
          >
            MaxDD (%)
          </text>
        </svg>
        {hover && hoverWindow ? (
          <ChartTooltip x={hover.x} y={hover.y}>
            <p className="font-semibold">{hoverWindow.buttonLabel}</p>
            <p className="mono">Net Return {fmtPct(hoverWindow.metrics.net_return_pct)}</p>
            <p className="mono">{fmtUsd(hoverWindow.metrics.net_usd_on_2000)} on $2,000</p>
            <p className="mono">MaxDD {fmtNum(hoverWindow.metrics.max_dd_pct)}%</p>
            <p className="mono">PF {fmtPf2(hoverWindow.metrics.profit_factor)}</p>
          </ChartTooltip>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[var(--ink-soft)]">
        <LegendSwatch color={RETURN_COLOR} label="Net Return (%) · left axis" />
        <LegendSwatch color={DD_COLOR} label="Max Drawdown (%) · right axis" />
      </div>
    </ChartShell>
  );
}

function KpiTile({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-3">
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink-faint)]">{label}</p>
      <p className="mono mt-1 text-[1.15rem] font-semibold text-[var(--ink)]">{value}</p>
      <p className="mt-1 text-[12px] text-[var(--ink-soft)]">{detail}</p>
    </div>
  );
}

function LegendSwatch({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-block h-2.5 w-2.5 rounded-[2px]" style={{ background: color }} />
      {label}
    </span>
  );
}

function pointerHover(
  event: PointerEvent<SVGRectElement> | MouseEvent<SVGRectElement>,
  windowId: WindowId,
  series: "return" | "dd",
): Hover {
  const svg = event.currentTarget.ownerSVGElement;
  const host = svg?.parentElement;
  if (!svg || !host) {
    return { windowId, series, x: 0, y: 0 };
  }
  const rect = host.getBoundingClientRect();
  return {
    windowId,
    series,
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  };
}
