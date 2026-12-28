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
    <header className="header-3d sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg-elev)]/85 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <a
            href={hrefFor("home")}
            onClick={(event) => {
              event.preventDefault();
              go("home");
            }}
            className="group flex shrink-0 items-center gap-2.5"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            </span>
            <span className="ltr text-[1.15rem] font-semibold tracking-tight text-[var(--ink)] transition-opacity group-hover:opacity-80 sm:text-[1.3rem]">
              ᗪᗩᖇᗩᑎᎥƳᗩ
            </span>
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
                  className={`nav-3d relative rounded-lg px-3 py-2 text-[13px] font-semibold ${
                    active
                      ? "nav-3d-active bg-[var(--ink)] text-[var(--bg-elev)]"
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
              className="btn-3d btn-3d-ghost inline-flex h-9 items-center rounded-lg border border-[var(--line-strong)] bg-[var(--bg)] px-3 text-sm font-semibold text-[var(--ink)] lg:hidden"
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
          className="animate-fade-up border-t border-[var(--line)] bg-[var(--bg-elev)] px-4 py-3 lg:hidden"
          aria-label="ناوبری موبایل"
        >
          <div className="mx-auto flex max-w-[1220px] flex-col gap-1">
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
                  className={`nav-3d rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    active
                      ? "nav-3d-active bg-[var(--ink)] text-[var(--bg-elev)]"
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
