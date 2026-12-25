type Bar = {
  label: string;
  value: number;
  display: string;
  color: string;
};

type Props = {
  title: string;
  bars: Bar[];
};

export function HorizontalBars({ title, bars }: Props) {
  const W = 540;
  const H = 320;
  const L = 48;
  const R = 78;
  const T = 28;
  const B = 28;
  const maxV = Math.max(...bars.map((b) => b.value), 1);
  const plotW = W - L - R;
  const rowH = (H - T - B) / bars.length;

  return (
    <div className="ltr overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg-elev)] p-3">
      <p className="mb-1 px-1 text-[12px] font-medium text-[var(--ink-soft)]">{title}</p>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title}>
        {bars.map((bar, i) => {
          const y = T + i * rowH + rowH * 0.22;
          const h = rowH * 0.56;
          const w = (bar.value / maxV) * plotW;
          return (
            <g key={bar.label}>
              <text
                x={L - 8}
                y={y + h / 2 + 4}
                textAnchor="end"
                fill="var(--ink)"
                fontSize={12}
                fontFamily="Inter, sans-serif"
                fontWeight={600}
              >
                {bar.label}
              </text>
              <rect x={L} y={y} width={Math.max(w, 1)} height={h} rx={3} fill={bar.color} />
              <text
                x={L + w + 8}
                y={y + h / 2 + 4}
                fill="var(--ink)"
                fontSize={12}
                fontFamily="IBM Plex Mono, monospace"
              >
                {bar.display}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
