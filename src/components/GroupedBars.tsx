type Series = {
  name: string;
  color: string;
  values: number[];
};

type Props = {
  labels: string[];
  series: Series[];
  format: (value: number) => string;
  reference?: { value: number; label: string };
  yLabel?: string;
};

export function GroupedBars({ labels, series, format, reference, yLabel }: Props) {
  const W = 540;
  const H = 320;
  const L = 52;
  const R = 16;
  const T = 28;
  const B = 58;
  const all = series.flatMap((s) => s.values);
  if (reference) all.push(reference.value);
  const minV = Math.min(0, ...all);
  const maxV = Math.max(...all, 0.1);
  const pad = (maxV - minV) * 0.12;
  const y0 = minV - (minV < 0 ? pad : 0);
  const y1 = maxV + pad;
  const plotW = W - L - R;
  const plotH = H - T - B;
  const groupW = plotW / labels.length;
  const barW = Math.min(22, (groupW - 16) / series.length);
  const sy = (v: number) => T + ((y1 - v) / (y1 - y0)) * plotH;
  const ticks = 4;
  const tickVals = Array.from({ length: ticks + 1 }, (_, i) => y0 + ((y1 - y0) * i) / ticks);

  return (
    <div className="ltr overflow-hidden rounded-lg border border-[var(--line)] bg-[var(--bg-elev)] p-3">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img">
        {tickVals.map((tv) => (
          <g key={tv}>
            <line
              x1={L}
              x2={W - R}
              y1={sy(tv)}
              y2={sy(tv)}
              stroke="var(--line)"
              strokeWidth={1}
            />
            <text
              x={L - 8}
              y={sy(tv) + 4}
              textAnchor="end"
              fill="var(--ink-faint)"
              fontSize={11}
              fontFamily="IBM Plex Mono, monospace"
            >
              {format(tv)}
            </text>
          </g>
        ))}
        {reference ? (
          <line
            x1={L}
            x2={W - R}
            y1={sy(reference.value)}
            y2={sy(reference.value)}
            stroke="var(--ink-soft)"
            strokeDasharray="4 4"
            strokeWidth={1.2}
          />
        ) : null}
        {labels.map((label, i) => {
          const gx = L + i * groupW + groupW / 2;
          const totalW = series.length * barW + (series.length - 1) * 4;
          return (
            <g key={label}>
              {series.map((s, si) => {
                const v = s.values[i];
                const x = gx - totalW / 2 + si * (barW + 4);
                const y = sy(Math.max(v, 0));
                const h = Math.abs(sy(v) - sy(0));
                return (
                  <g key={s.name}>
                    <rect x={x} y={v >= 0 ? y : sy(0)} width={barW} height={Math.max(h, 1)} fill={s.color} rx={2} />
                    <text
                      x={x + barW / 2}
                      y={v >= 0 ? y - 5 : sy(0) + h + 12}
                      textAnchor="middle"
                      fill="var(--ink-soft)"
                      fontSize={10}
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {format(v)}
                    </text>
                  </g>
                );
              })}
              <text
                x={gx}
                y={H - 28}
                textAnchor="middle"
                fill="var(--ink)"
                fontSize={12}
                fontFamily="Inter, sans-serif"
                fontWeight={600}
              >
                {label}
              </text>
            </g>
          );
        })}
        {yLabel ? (
          <text
            transform={`translate(14 ${T + plotH / 2}) rotate(-90)`}
            textAnchor="middle"
            fill="var(--ink-faint)"
            fontSize={11}
            fontFamily="Inter, sans-serif"
          >
            {yLabel}
          </text>
        ) : null}
      </svg>
      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 px-1">
        {series.map((s) => (
          <span key={s.name} className="inline-flex items-center gap-1.5 text-[12px] text-[var(--ink-soft)]">
            <span className="inline-block h-2.5 w-2.5 rounded-[2px]" style={{ background: s.color }} />
            {s.name}
          </span>
        ))}
        {reference ? (
          <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--ink-soft)]">
            <span className="inline-block w-4 border-t border-dashed border-[var(--ink-soft)]" />
            {reference.label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
