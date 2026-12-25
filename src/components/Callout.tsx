type Props = {
  children: string;
};

export function Callout({ children }: Props) {
  return (
    <aside className="rounded-lg border border-[var(--line)] bg-[var(--bg-muted)] px-4 py-3">
      <p className="fa text-[0.98rem] leading-8 text-[var(--ink-soft)]">{children}</p>
    </aside>
  );
}
