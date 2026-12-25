import { clusterRollups } from "../lib/data";
import { fmtR, fmtShare } from "../lib/format";
import { FEATURE_ROWS, FEATURE_Z, LOSS_COLOR, WIN_COLOR } from "../lib/palette";

function heatColor(v: number, dark: boolean): string {
  const t = Math.min(1, Math.abs(v) / 1.4);
  if (Math.abs(v) < 0.08) return dark ? "rgba(245,240,232,0.06)" : "rgba(28,25,23,0.04)";
  if (v < 0) {
    return dark ? `rgba(248,113,113,${0.16 + 0.62 * t})` : `rgba(185,28,28,${0.12 + 0.62 * t})`;
  }
  return dark ? `rgba(96,165,250,${0.16 + 0.62 * t})` : `rgba(29,78,216,${0.12 + 0.62 * t})`;
}

export function ZHeatmap({ dark }: { dark: boolean }) {
  const cols = clusterRollups();

  return (
    <div className="ltr rounded-lg border border-[var(--line)] bg-[var(--bg-elev)] p-4">
      <p className="mb-2 text-[11px] text-[var(--ink-faint)] sm:hidden">Scroll sideways to see all clusters.</p>
      <div className="overflow-x-auto">
      <div className="grid min-w-[760px] grid-cols-[200px_repeat(4,minmax(0,1fr))] gap-2">
        <div className="sticky left-0 z-[1] bg-[var(--bg-elev)]" />
        {cols.map((c) => {
          const winPct = (c.wins / c.n) * 100;
          return (
            <div key={c.id} className="px-1 pb-2 text-center">
              <p className="text-sm font-semibold text-[var(--ink)]">
                C{c.id} ({c.n})
              </p>
              <p className="mono mt-1 whitespace-nowrap text-[12px] text-[var(--ink-soft)]">
                {c.wins} W · {c.losses} L ({c.wr.toFixed(1)}%)
              </p>
              <p className="mono mt-0.5 whitespace-nowrap text-[12px] font-semibold text-[var(--ink)]">
                {fmtR(c.netR)} ({fmtShare(c.netRShare)} of R)
              </p>
              <div className="mt-2 flex h-2 overflow-hidden rounded-sm">
                <div style={{ width: `${winPct}%`, background: WIN_COLOR }} />
                <div style={{ width: `${100 - winPct}%`, background: LOSS_COLOR }} />
              </div>
            </div>
          );
        })}
        {FEATURE_ROWS.map((name, i) => (
          <FeatureRow key={name} name={name} values={FEATURE_Z[i]} dark={dark} />
        ))}
      </div>
      </div>
      <p className="mt-3 text-[12px] text-[var(--ink-faint)]">
        Mean Train z-score. Blue is above the Train average; red is below it.
      </p>
    </div>
  );
}

function FeatureRow({ name, values, dark }: { name: string; values: number[]; dark: boolean }) {
  return (
    <>
      <div className="sticky left-0 z-[1] flex items-center justify-end bg-[var(--bg-elev)] pr-2 text-[12px] text-[var(--ink-soft)]">{name}</div>
      {values.map((v, j) => (
        <div
          key={`${name}-${j}`}
          className="flex h-11 items-center justify-center rounded-md text-[13px] font-medium text-[var(--ink)]"
          style={{ background: heatColor(v, dark) }}
        >
          <span className="mono">
            {v > 0 ? "+" : ""}
            {v.toFixed(2)}
          </span>
        </div>
      ))}
    </>
  );
}
