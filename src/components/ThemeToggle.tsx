import type { ThemeMode } from "../lib/types";

type Props = {
  theme: ThemeMode;
  onToggle: () => void;
};

export function ThemeToggle({ theme, onToggle }: Props) {
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      className="ltr inline-flex h-9 items-center gap-2 rounded-md border border-[var(--line-strong)] bg-[var(--bg-elev)] px-3 text-xs font-medium text-[var(--ink)] transition hover:bg-[var(--bg-muted)]"
      aria-label={`Switch to ${next} theme`}
    >
      <span className="mono text-[11px] uppercase tracking-wide text-[var(--ink-faint)]">
        {theme === "dark" ? "Dark" : "Light"}
      </span>
      <span aria-hidden="true">{theme === "dark" ? "☾" : "☀"}</span>
    </button>
  );
}
