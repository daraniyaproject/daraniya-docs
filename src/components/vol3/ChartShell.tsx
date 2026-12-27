import type { ReactNode } from "react";

type Props = {
  kicker: string;
  title: string;
  children: ReactNode;
};

export function ChartShell({ kicker, title, children }: Props) {
  return (
    <section className="vol3-chart my-6 overflow-visible rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] p-3 sm:p-5">
      <p className="mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-faint)]">{kicker}</p>
      <h3 className="mt-1 text-[1.05rem] font-semibold leading-7 text-[var(--ink)]">{title}</h3>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}
