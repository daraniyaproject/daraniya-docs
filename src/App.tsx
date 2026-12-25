import { useEffect, useState } from "react";
import { Dashboard } from "./components/Dashboard";
import { Footer } from "./components/Footer";
import { Guide } from "./components/Guide";
import { Header } from "./components/Header";
import type { TabId, ThemeMode } from "./lib/types";

function readTheme(): ThemeMode {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export default function App() {
  const [tab, setTab] = useState<TabId>("dashboard");
  const [theme, setTheme] = useState<ThemeMode>(readTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("daraniya-theme", theme);
  }, [theme]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Header
        tab={tab}
        onTab={setTab}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      />
      <main className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-12">
        {tab === "dashboard" ? (
          <Dashboard dark={theme === "dark"} />
        ) : (
          <Guide onOpenDashboard={() => setTab("dashboard")} />
        )}
      </main>
      <Footer />
    </div>
  );
}
