import type { ReactNode } from "react";

type Props = {
  x: number;
  y: number;
  children: ReactNode;
};

export function ChartTooltip({ x, y, children }: Props) {
  return (
    <div
      className="pointer-events-none absolute z-20 min-w-[168px] max-w-[220px] rounded-lg border border-[var(--line-strong)] bg-[var(--bg-elev)] px-3 py-2 shadow-lg"
      style={{
        left: x,
        top: y,
        transform: "translate(-50%, 12px)",
      }}
    >
      <div className="ltr space-y-0.5 text-[12px] leading-5 text-[var(--ink)]">{children}</div>
    </div>
  );
}
