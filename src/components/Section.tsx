import type { ReactNode } from "react";

type Props = {
  heading: string;
  children: ReactNode;
};

export function Section({ heading, children }: Props) {
  return (
    <section className="space-y-5">
      <h2 className="fa text-[1.35rem] font-bold leading-9 text-[var(--ink)]">{heading}</h2>
      {children}
    </section>
  );
}
