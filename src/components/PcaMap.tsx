import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { charts, webData } from "../lib/data";
import { fmtNum, fmtSigned } from "../lib/format";
import { CLUSTER_COLORS, LOSS_COLOR, WIN_COLOR } from "../lib/palette";
import type { PeriodFilter, TradeTuple, ViewMode } from "../lib/types";

type Props = {
  view: ViewMode;
  period: PeriodFilter;
  chartIdx: number | "all";
};

type Hover = {
  trade: TradeTuple;
  x: number;
  y: number;
};

const PAD = { l: 64, r: 22, t: 18, b: 52 };

function periodMatch(trade: TradeTuple, period: PeriodFilter): boolean {
  if (period === "all") return true;
  return period === "oos" ? trade[4] === 1 : trade[4] === 0;
}

export function PcaMap({ view, period, chartIdx }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState({ w: 1100, h: 620 });
  const [hover, setHover] = useState<Hover | null>(null);
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  const points = useMemo(
    () =>
      webData.trades.filter(
        (t) => periodMatch(t, period) && (chartIdx === "all" || t[6] === chartIdx),
      ),
    [period, chartIdx],
  );

  const bounds = useMemo(() => {
    let minX = -6;
    let maxX = 6;
    let minY = -6;
    let maxY = 6;
    for (const t of webData.trades) {
      minX = Math.min(minX, t[0]);
      maxX = Math.max(maxX, t[0]);
      minY = Math.min(minY, t[1]);
      maxY = Math.max(maxY, t[1]);
    }
    const padX = (maxX - minX) * 0.06;
    const padY = (maxY - minY) * 0.06;
    return { minX: minX - padX, maxX: maxX + padX, minY: minY - padY, maxY: maxY + padY };
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = Math.max(320, el.clientWidth);
      setSize({ w, h: Math.round(Math.min(640, Math.max(420, w * 0.56))) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const obs = new MutationObserver(() => {
      setDark(document.documentElement.classList.contains("dark"));
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);

  const project = (x: number, y: number) => {
    const plotW = size.w - PAD.l - PAD.r;
    const plotH = size.h - PAD.t - PAD.b;
    const sx = PAD.l + ((x - bounds.minX) / (bounds.maxX - bounds.minX)) * plotW;
    const sy = PAD.t + ((bounds.maxY - y) / (bounds.maxY - bounds.minY)) * plotH;
    return { sx, sy };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(size.w * dpr);
    canvas.height = Math.round(size.h * dpr);
    canvas.style.width = `${size.w}px`;
    canvas.style.height = `${size.h}px`;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const ink = dark ? "#f5f0e8" : "#1c1917";
    const faint = dark ? "#9a9286" : "#78716c";
    const grid = dark ? "#2e2b26" : "#e4dfd4";
    const axis = dark ? "#3f3b34" : "#d6d0c4";
    const bg = dark ? "#1a1916" : "#fffcf7";

    ctx.clearRect(0, 0, size.w, size.h);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size.w, size.h);

    const xTicks = niceTicks(bounds.minX, bounds.maxX);
    const yTicks = niceTicks(bounds.minY, bounds.maxY);

    ctx.strokeStyle = grid;
    ctx.lineWidth = 1;
    ctx.font = "11px Inter, sans-serif";
    ctx.fillStyle = faint;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (const t of xTicks) {
      const { sx } = project(t, 0);
      ctx.beginPath();
      ctx.moveTo(sx, PAD.t);
      ctx.lineTo(sx, size.h - PAD.b);
      ctx.stroke();
      ctx.fillText(String(t), sx, size.h - PAD.b + 8);
    }
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (const t of yTicks) {
      const { sy } = project(0, t);
      ctx.beginPath();
      ctx.moveTo(PAD.l, sy);
      ctx.lineTo(size.w - PAD.r, sy);
      ctx.stroke();
      ctx.fillText(String(t), PAD.l - 8, sy);
    }

    const zero = project(0, 0);
    ctx.strokeStyle = axis;
    ctx.beginPath();
    ctx.moveTo(zero.sx, PAD.t);
    ctx.lineTo(zero.sx, size.h - PAD.b);
    ctx.moveTo(PAD.l, zero.sy);
    ctx.lineTo(size.w - PAD.r, zero.sy);
    ctx.stroke();

    for (const t of points) {
      const { sx, sy } = project(t[0], t[1]);
      ctx.beginPath();
      ctx.fillStyle =
        view === "clusters" ? CLUSTER_COLORS[t[2]] : t[3] === 1 ? WIN_COLOR : LOSS_COLOR;
      ctx.globalAlpha = 0.62;
      ctx.arc(sx, sy, 2.35, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    if (view === "clusters") {
      webData.km4_centroids.forEach((c, i) => {
        const { sx, sy } = project(c[0], c[1]);
        ctx.beginPath();
        ctx.moveTo(sx, sy - 10);
        ctx.lineTo(sx + 10, sy);
        ctx.lineTo(sx, sy + 10);
        ctx.lineTo(sx - 10, sy);
        ctx.closePath();
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.fillStyle = ink;
        ctx.font = "600 11px Inter, sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        ctx.fillText(`C${i}`, sx + 10, sy - 6);
      });
    } else {
      webData.win_centroids.forEach((c, i) => {
        const { sx, sy } = project(c[0], c[1]);
        ctx.beginPath();
        ctx.arc(sx, sy, 9, 0, Math.PI * 2);
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.fillStyle = ink;
        ctx.font = "600 11px Inter, sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "bottom";
        ctx.fillText(`W${i}`, sx + 11, sy - 6);
      });
      webData.loss_centroids.forEach((c, i) => {
        const { sx, sy } = project(c[0], c[1]);
        ctx.fillStyle = bg;
        ctx.fillRect(sx - 8, sy - 8, 16, 16);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2.4;
        ctx.strokeRect(sx - 8, sy - 8, 16, 16);
        ctx.fillStyle = ink;
        ctx.font = "600 11px Inter, sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillText(`L${i}`, sx + 11, sy + 6);
      });
    }

    ctx.fillStyle = faint;
    ctx.font = "12px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(
      `PC1 (${(webData.evr[0] * 100).toFixed(2)}% of variance)`,
      (PAD.l + size.w - PAD.r) / 2,
      size.h - 8,
    );
    ctx.save();
    ctx.translate(16, (PAD.t + size.h - PAD.b) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textBaseline = "middle";
    ctx.fillText(`PC2 (${(webData.evr[1] * 100).toFixed(2)}% of variance)`, 0, 0);
    ctx.restore();
  }, [bounds, dark, points, size, view]);

  const onMove = (event: MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    let best: TradeTuple | null = null;
    let bestD = 10;
    for (const t of points) {
      const p = project(t[0], t[1]);
      const d = Math.hypot(p.sx - x, p.sy - y);
      if (d < bestD) {
        bestD = d;
        best = t;
      }
    }
    setHover(best ? { trade: best, x, y } : null);
  };

  return (
    <div ref={wrapRef} className="ltr relative overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg-elev)]">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Two-dimensional PCA map of Engine 1 trades"
        onMouseMove={onMove}
        onMouseLeave={() => setHover(null)}
        className="block w-full cursor-crosshair"
      />
      {hover ? (
        <div
          className="pointer-events-none absolute z-10 min-w-[190px] rounded-md border border-[var(--line-strong)] bg-[var(--bg-elev)] px-3 py-2 text-[12px] shadow-sm"
          style={{
            left: Math.min(hover.x + 14, size.w - 210),
            top: Math.max(8, hover.y - 12),
          }}
        >
          <TooltipRow label="Chart" value={charts[hover.trade[6]]} />
          <TooltipRow label="Cluster" value={`C${hover.trade[2]}`} />
          <TooltipRow label="Period" value={hover.trade[4] === 1 ? "OOS" : "Train"} />
          <TooltipRow label="Outcome" value={hover.trade[3] === 1 ? "Winner" : "Loser"} />
          <TooltipRow label="Net R" value={fmtSigned(hover.trade[5], 2)} />
          <TooltipRow
            label="(PC1, PC2)"
            value={`(${fmtNum(hover.trade[0], 2)}, ${fmtNum(hover.trade[1], 2)})`}
          />
        </div>
      ) : null}
    </div>
  );
}

function TooltipRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-0.5">
      <span className="text-[var(--ink-faint)]">{label}</span>
      <span className="mono text-[var(--ink)]">{value}</span>
    </div>
  );
}

function niceTicks(min: number, max: number): number[] {
  const span = max - min;
  const step = span > 14 ? 4 : span > 8 ? 2 : 1;
  const start = Math.ceil(min / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= max + 1e-9; v += step) ticks.push(Number(v.toFixed(2)));
  return ticks;
}
