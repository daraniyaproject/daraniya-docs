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
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = (next: RouteId) => {
    if (parseHash() === next) {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.location.hash = next;
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300">
      <Header
        route={route}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
      />

      <main className="mx-auto max-w-[1220px] px-5 py-8 sm:px-8 sm:py-11">
        <div key={route} className="animate-page-enter">
          {route === "home" ? <Home onNavigate={navigate} /> : null}
          {isVolumeId(route) ? <VolumeReader volumeId={route} onNavigate={navigate} /> : null}
          {route === "dashboard" ? (
            <div className="space-y-8">
              <div className="relative overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] px-6 py-6 shadow-sm sm:flex sm:items-center sm:justify-between">
                <div className="pointer-events-none absolute -left-16 -top-16 h-44 w-44 rounded-full bg-[var(--accent-soft)] blur-3xl" />
                <div className="relative">
                  <p className="ltr mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-faint)]">
                    clustering study · stage40.2 · 10 charts
                  </p>
                  <h1 className="fa mt-2 text-[1.4rem] font-bold leading-9 text-[var(--ink)]">
                    داشبورد تعاملی خوشه‌بندی موتور ۱
                  </h1>
                </div>
                <a
                  href={hrefFor("vol-4")}
                  onClick={(event) => {
                    event.preventDefault();
                    navigate("vol-4");
                  }}
                  className="group relative mt-4 inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-2.5 text-sm font-semibold text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--bg-muted)] sm:mt-0"
                >
                  <span>راهنمای روایی جلد ۴</span>
                  <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span>
                </a>
              </div>
              <Dashboard dark={theme === "dark"} />
            </div>
          ) : null}
        </div>
      </main>

      <Footer />
    </div>
  );
}
