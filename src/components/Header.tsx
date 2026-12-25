import { useState } from "react";
import { hrefFor } from "../lib/routes";
import type { RouteId, ThemeMode } from "../lib/types";
import { VOLUMES } from "../lib/volumes";
import { ThemeToggle } from "./ThemeToggle";

type Props = {
  route: RouteId;
  onNavigate: (route: RouteId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
};

const PRIMARY: { id: RouteId; label: string }[] = [
  { id: "home", label: "خانه" },
  { id: "dashboard", label: "داشبورد تعاملی" },
  ...VOLUMES.map((volume) => ({ id: volume.id, label: volume.navLabel })),
];

export function Header({ route, onNavigate, theme, onToggleTheme }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (next: RouteId) => {
    setMenuOpen(false);
    onNavigate(next);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg-elev)]/92 backdrop-blur">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-3 sm:px-8">
        <a
          href={hrefFor("home")}
          onClick={(event) => {
            event.preventDefault();
            go("home");
          }}
          className="ltr shrink-0 text-[1.15rem] font-semibold tracking-tight text-[var(--ink)] sm:text-[1.3rem]"
        >
          ᗪᗩᖇᗩᑎᎥƳᗩ
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="ناوبری اصلی">
          {PRIMARY.map((item) => {
            const active = route === item.id;
            return (
              <a
                key={item.id}
                href={hrefFor(item.id)}
                onClick={(event) => {
                  event.preventDefault();
                  go(item.id);
                }}
                className={`rounded-md px-2.5 py-2 text-[13px] font-semibold transition ${
                  active
                    ? "bg-[var(--ink)] text-[var(--bg-elev)]"
                    : "text-[var(--ink-soft)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-md border border-[var(--line-strong)] bg-[var(--bg)] px-3 text-sm font-semibold text-[var(--ink)] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "بستن" : "فهرست"}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          className="border-t border-[var(--line)] px-4 py-3 lg:hidden"
          aria-label="ناوبری موبایل"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col gap-1">
            {PRIMARY.map((item) => {
              const active = route === item.id;
              return (
                <a
                  key={item.id}
                  href={hrefFor(item.id)}
                  onClick={(event) => {
                    event.preventDefault();
                    go(item.id);
                  }}
                  className={`rounded-md px-3 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-[var(--ink)] text-[var(--bg-elev)]"
                      : "text-[var(--ink)] hover:bg-[var(--bg-muted)]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
