import type { TabId, ThemeMode } from "../lib/types";
import { ThemeToggle } from "./ThemeToggle";

type Props = {
  tab: TabId;
  onTab: (tab: TabId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
};

const TABS: { id: TabId; fa: string; en: string }[] = [
  { id: "dashboard", fa: "داشبورد تعاملی", en: "Interactive Analysis" },
  { id: "guide", fa: "راهنمای روایی کامل", en: "Plain-Language Guide" },
];

export function Header({ tab, onTab, theme, onToggleTheme }: Props) {
  return (
    <header className="border-b border-[var(--line)] bg-[var(--bg-elev)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 py-6 sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="ltr mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-faint)]">
              stage40.2 · 10 live charts
            </p>
            <h1 className="ltr mt-2 text-[1.35rem] font-semibold leading-snug tracking-tight text-[var(--ink)] sm:text-[1.6rem]">
              ᗪᗩᖇᗩᑎᎥƳᗩ Engine 1 — Trade Clustering Analysis
            </h1>
          </div>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
        <nav className="flex flex-wrap gap-2" aria-label="Primary">
          {TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTab(item.id)}
                className={`rounded-md border px-3.5 py-2 text-right transition ${
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg-elev)]"
                    : "border-[var(--line-strong)] bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--bg-muted)]"
                }`}
              >
                <span className="fa block text-sm font-semibold">{item.fa}</span>
                <span className="ltr mt-0.5 block text-[11px] opacity-75">{item.en}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
