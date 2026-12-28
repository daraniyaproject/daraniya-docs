import { useMemo, useState, type MouseEvent, type PointerEvent } from "react";
import { ENGINE_HISTORY, type EngineHistory } from "../../data/performanceData";
import { fmtEdge, fmtInt, fmtPct, fmtPf2 } from "../../lib/chartFormat";
import { ChartShell } from "./ChartShell";
import { ChartTooltip } from "./ChartTooltip";

const PF_COLOR = "#7C3AED";
const RETURN_COLOR = "#2563EB";
const DD_COLOR = "#D97706";
const ENGINE_COLORS = ["#2563EB", "#D97706", "#7C3AED", "#0F766E"] as const;

type Hover = {
  engineId: EngineHistory["id"];
  panel: "pf" | "history";
  x: number;
  y: number;
};

export function EngineComparisonChart() {
  const [hover, setHover] = useState<Hover | null>(null);
  const hoverEngine = hover ? ENGINE_HISTORY.find((item) => item.id === hover.engineId) : null;

  return (
    <ChartShell kicker="Chart 3 · Full history · E1 stage40.3" title="Four-Engine Full-History Comparison">
      <div className="grid gap-4 lg:grid-cols-2">
        <ProfitFactorPanel hover={hover} onHover={setHover} />
        <HistoryPanel hover={hover} onHover={setHover} />
      </div>
      {hover && hoverEngine ? (
        <p className="sr-only">
          {hoverEngine.label}: PF {fmtPf2(hoverEngine.metrics.profit_factor)}, net return{" "}
          {fmtPct(hoverEngine.metrics.net_return_pct)}
        </p>
      ) : null}
    </ChartShell>
  );
}

function ProfitFactorPanel({
  hover,
  onHover,
}: {
  hover: Hover | null;
  onHover: (value: Hover | null) => void;
}) {
  const chart = useMemo(() => {
    const W = 520;
    const H = 300;
    const L = 42;
    const R = 18;
    const T = 28;
    const B = 48;
    const plotW = W - L - R;
    const plotH = H - T - B;
    const maxPf = Math.max(...ENGINE_HISTORY.map((item) => item.metrics.profit_factor), 1);
    const yMax = Math.max(2.2, maxPf * 1.18);
    const groupW = plotW / ENGINE_HISTORY.length;
    const barW = Math.min(42, groupW * 0.46);
    const sy = (value: number) => T + ((yMax - value) / yMax) * plotH;
    return { W, H, L, R, T, B, plotW, plotH, yMax, groupW, barW, sy };
  }, []);

  const hoverEngine =
    hover?.panel === "pf" ? ENGINE_HISTORY.find((item) => item.id === hover.engineId) : null;

  return (
    <div className="relative rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3">
      <p className="text-[13px] font-semibold text-[var(--ink)]">Panel A · Profit Factor (PF)</p>
      <svg
        viewBox={`0 0 ${chart.W} ${chart.H}`}
        width="100%"
        role="img"
        aria-label="Profit factor across four engines"
        className="mt-2"
        onPointerLeave={() => onHover(null)}
      >
        {[0, 0.5, 1, 1.5, 2].filter((tick) => tick <= chart.yMax).map((tick) => {
          const y = chart.sy(tick);
          return (
            <g key={tick}>
              <line x1={chart.L} x2={chart.W - chart.R} y1={y} y2={y} stroke="var(--line)" />
              <text
                x={chart.L - 8}
                y={y + 4}
                textAnchor="end"
                fill="var(--ink-faint)"
                fontSize={12}
                fontFamily="IBM Plex Mono, monospace"
              >
                {tick.toFixed(1)}
              </text>
            </g>
          );
        })}
        <line
          x1={chart.L}
          x2={chart.W - chart.R}
          y1={chart.sy(1)}
          y2={chart.sy(1)}
          stroke="var(--ink-soft)"
          strokeDasharray="5 4"
          strokeWidth={1.4}
        />
        <text
          x={chart.W - chart.R}
          y={chart.T - 8}
          textAnchor="end"
          fill="var(--ink-soft)"
          fontSize={12}
          fontFamily="IBM Plex Mono, monospace"
        >
          Dashed line = PF 1.0
        </text>
        {ENGINE_HISTORY.map((engine, index) => {
          const gx = chart.L + index * chart.groupW + chart.groupW / 2;
          const x = gx - chart.barW / 2;
          const y = chart.sy(engine.metrics.profit_factor);
          const h = Math.max(chart.sy(0) - y, 1);
          return (
            <g key={engine.id}>
              <rect
                x={x}
                y={y}
                width={chart.barW}
                height={h}
                rx={3}
                fill={ENGINE_COLORS[index] ?? PF_COLOR}
                className="cursor-pointer"
                onPointerEnter={(event) => onHover(pointerHover(event, engine.id, "pf"))}
                onPointerMove={(event) => onHover(pointerHover(event, engine.id, "pf"))}
                onClick={(event) => onHover(pointerHover(event, engine.id, "pf"))}
              />
              <text
                x={gx}
                y={y - 8}
                textAnchor="middle"
                fill="var(--ink)"
                fontSize={12}
                fontFamily="IBM Plex Mono, monospace"
              >
                {fmtPf2(engine.metrics.profit_factor)}
              </text>
              <text
                x={gx}
                y={chart.H - 20}
                textAnchor="middle"
                fill="var(--ink)"
                fontSize={12}
                fontFamily="Inter, sans-serif"
                fontWeight={600}
              >
                {engine.label}
              </text>
            </g>
          );
        })}
      </svg>
      {hover?.panel === "pf" && hoverEngine ? (
        <ChartTooltip x={hover.x} y={hover.y}>
          <EngineTooltip engine={hoverEngine} />
        </ChartTooltip>
      ) : null}
    </div>
  );
}

function HistoryPanel({
  hover,
  onHover,
}: {
  hover: Hover | null;
  onHover: (value: Hover | null) => void;
}) {
  const chart = useMemo(() => {
    const W = 520;
    const H = 300;
    const L = 48;
    const R = 46;
    const T = 28;
    const B = 48;
    const plotW = W - L - R;
    const plotH = H - T - B;
    const maxReturn = Math.max(...ENGINE_HISTORY.map((item) => item.metrics.net_return_pct), 1);
    const maxDd = Math.max(...ENGINE_HISTORY.map((item) => item.metrics.max_dd_pct), 1);
    const yReturnMax = maxReturn * 1.18;
    const yDdMax = maxDd * 1.28;
    const groupW = plotW / ENGINE_HISTORY.length;
    const barW = Math.min(22, groupW * 0.28);
    const syReturn = (value: number) => T + ((yReturnMax - value) / yReturnMax) * plotH;
    const syDd = (value: number) => T + ((yDdMax - value) / yDdMax) * plotH;
    return { W, H, L, R, T, B, plotW, plotH, yReturnMax, yDdMax, groupW, barW, syReturn, syDd };
  }, []);

  const hoverEngine =
    hover?.panel === "history" ? ENGINE_HISTORY.find((item) => item.id === hover.engineId) : null;

  return (
    <div className="relative rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3">
      <p className="text-[13px] font-semibold text-[var(--ink)]">
        Panel B · Full-History Net Return (%) & Max Drawdown (%)
      </p>
      <svg
        viewBox={`0 0 ${chart.W} ${chart.H}`}
        width="100%"
        role="img"
        aria-label="Full-history net return and max drawdown across four engines"
        className="mt-2"
        onPointerLeave={() => onHover(null)}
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
                fontSize={12}
                fontFamily="IBM Plex Mono, monospace"
              >
                {`${Math.round(chart.yReturnMax * tick)}%`}
              </text>
              <text
                x={chart.W - chart.R + 8}
                y={y + 4}
                textAnchor="start"
                fill="var(--ink-faint)"
                fontSize={12}
                fontFamily="IBM Plex Mono, monospace"
              >
                {`${(chart.yDdMax * tick).toFixed(1)}%`}
              </text>
            </g>
          );
        })}
        {ENGINE_HISTORY.map((engine, index) => {
          const gx = chart.L + index * chart.groupW + chart.groupW / 2;
          const retH = Math.max(chart.syReturn(0) - chart.syReturn(engine.metrics.net_return_pct), 1);
          const ddH = Math.max(chart.syDd(0) - chart.syDd(engine.metrics.max_dd_pct), 1);
          return (
            <g key={engine.id}>
              <rect
                x={gx - chart.barW - 3}
                y={chart.syReturn(engine.metrics.net_return_pct)}
                width={chart.barW}
                height={retH}
                rx={3}
                fill={RETURN_COLOR}
                className="cursor-pointer"
                onPointerEnter={(event) => onHover(pointerHover(event, engine.id, "history"))}
                onPointerMove={(event) => onHover(pointerHover(event, engine.id, "history"))}
                onClick={(event) => onHover(pointerHover(event, engine.id, "history"))}
              />
              <rect
                x={gx + 3}
                y={chart.syDd(engine.metrics.max_dd_pct)}
                width={chart.barW}
                height={ddH}
                rx={3}
                fill={DD_COLOR}
                className="cursor-pointer"
                onPointerEnter={(event) => onHover(pointerHover(event, engine.id, "history"))}
                onPointerMove={(event) => onHover(pointerHover(event, engine.id, "history"))}
                onClick={(event) => onHover(pointerHover(event, engine.id, "history"))}
              />
              <text
                x={gx}
                y={chart.H - 20}
                textAnchor="middle"
                fill="var(--ink)"
                fontSize={12}
                fontFamily="Inter, sans-serif"
                fontWeight={600}
              >
                {engine.label.replace("Engine ", "E")}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[var(--ink-soft)]">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-[2px]" style={{ background: RETURN_COLOR }} />
          Net Return (%)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-[2px]" style={{ background: DD_COLOR }} />
          Max Drawdown (%)
        </span>
      </div>
      {hover?.panel === "history" && hoverEngine ? (
        <ChartTooltip x={hover.x} y={hover.y}>
          <EngineTooltip engine={hoverEngine} />
        </ChartTooltip>
      ) : null}
    </div>
  );
}

function EngineTooltip({ engine }: { engine: EngineHistory }) {
  return (
    <>
      <p className="font-semibold">
        {engine.label} · {engine.chartCount} charts
      </p>
      <p className="mono">
        {engine.coverage.first_entry} → {engine.coverage.last_exit}
      </p>
      <p className="mono">PF {fmtPf2(engine.metrics.profit_factor)}</p>
      <p className="mono">Net Return {fmtPct(engine.metrics.net_return_pct)}</p>
      <p className="mono">MaxDD {engine.metrics.max_dd_pct.toFixed(2)}%</p>
      <p className="mono">Edge {fmtEdge(engine.metrics.expectancy_chart_r)}</p>
      <p className="mono">Trades {fmtInt(engine.metrics.trades)}</p>
    </>
  );
}

function pointerHover(
  event: PointerEvent<SVGRectElement> | MouseEvent<SVGRectElement>,
  engineId: EngineHistory["id"],
  panel: "pf" | "history",
): Hover {
  const svg = event.currentTarget.ownerSVGElement;
  const host = svg?.parentElement;
  if (!svg || !host) {
    return { engineId, panel, x: 0, y: 0 };
  }
  const rect = host.getBoundingClientRect();
  return {
    engineId,
    panel,
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  };
}
