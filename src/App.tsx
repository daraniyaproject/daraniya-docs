import { useEffect, useState } from "react";
import { Dashboard } from "./components/Dashboard";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Home } from "./components/Home";
import { VolumeReader } from "./components/VolumeReader";
import { hrefFor, parseHash } from "./lib/routes";
import type { RouteId, ThemeMode } from "./lib/types";
import { isVolumeId } from "./lib/volumes";

function readTheme(): ThemeMode {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export default function App() {
  const [route, setRoute] = useState<RouteId>(() => parseHash());
  const [theme, setTheme] = useState<ThemeMode>(readTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("daraniya-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, "", hrefFor("home"));
    }
    const onHashChange = () => {
      setRoute(parseHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (next: RouteId) => {
    if (parseHash() === next) {
      setRoute(next);
      window.scrollTo(0, 0);
      return;
    }
    window.location.hash = next;
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Header
        route={route}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
      />
      <main className="mx-auto max-w-[1200px] px-5 py-8 sm:px-8 sm:py-10">
        {route === "home" ? <Home onNavigate={navigate} /> : null}
        {isVolumeId(route) ? <VolumeReader volumeId={route} onNavigate={navigate} /> : null}
        {route === "dashboard" ? (
          <div className="space-y-8">
            <div className="flex flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="ltr mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-faint)]">
                  clustering study · stage40.2 · 10 charts
                </p>
                <h1 className="fa mt-2 text-[1.35rem] font-bold leading-9 text-[var(--ink)]">
                  داشبورد تعاملی خوشه‌بندی موتور ۱
                </h1>
              </div>
              <a
                href={hrefFor("vol-4")}
                onClick={(event) => {
                  event.preventDefault();
                  navigate("vol-4");
                }}
                className="inline-flex items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition hover:bg-[var(--bg-muted)]"
              >
                راهنمای روایی جلد ۴
              </a>
            </div>
            <Dashboard dark={theme === "dark"} />
          </div>
        ) : null}
      </main>
      <Footer />
    </div>
  );
}
