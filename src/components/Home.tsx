import { hrefFor } from "../lib/routes";
import type { RouteId } from "../lib/types";
import { VOLUMES } from "../lib/volumes";
import { ScrollReveal } from "./ScrollReveal";
import { Tilt3D } from "./Tilt3D";

type Props = {
  onNavigate: (route: RouteId) => void;
};

const HIGHLIGHTS = [
  { value: "+391.86%", label: "بازده ساده سبد چهارموتوره (۲۰۲۵–۲۰۲۶)" },
  { value: "1.65", label: "ضریب سودآوری (Profit Factor)" },
  { value: "1,828", label: "معامله واقعی در پژوهش خوشه‌بندی" },
  { value: "23", label: "چارت زنده و تعاملی مستند" },
];

const ENGINE_NODES = [
  { cx: 120, cy: 28, label: "E1" },
  { cx: 212, cy: 120, label: "E2" },
  { cx: 120, cy: 212, label: "E3" },
  { cx: 28, cy: 120, label: "E4" },
];

function EngineShowcase() {
  return (
    <div className="engine-showcase relative mx-auto h-40 w-40 sm:h-48 sm:w-48 lg:h-56 lg:w-56">
      <svg viewBox="-10 -10 260 260" className="h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="engine-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.15" />
          </radialGradient>
        </defs>
        <ellipse
          cx="120"
          cy="196"
          rx="78"
          ry="16"
          fill="var(--accent-soft)"
          opacity="0.7"
        />
        <circle
          cx="120"
          cy="120"
          r="92"
          fill="none"
          stroke="var(--line-strong)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        <circle
          cx="120"
          cy="120"
          r="58"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.4"
          className="animate-dash-flow"
          opacity="0.7"
        />
        <line x1="120" y1="30" x2="120" y2="95" stroke="var(--accent)" strokeWidth="1.5" className="animate-dash-flow" />
        <line x1="210" y1="120" x2="145" y2="120" stroke="var(--accent)" strokeWidth="1.5" className="animate-dash-flow" />
        <line x1="120" y1="210" x2="120" y2="145" stroke="var(--accent)" strokeWidth="1.5" className="animate-dash-flow" />
        <line x1="30" y1="120" x2="95" y2="120" stroke="var(--accent)" strokeWidth="1.5" className="animate-dash-flow" />

        <circle cx="120" cy="120" r="28" fill="url(#engine-core-glow)" className="animate-pulse-soft" />
        <circle cx="120" cy="120" r="12" fill="var(--accent)" />
        <circle cx="120" cy="78" r="4" fill="var(--accent)" className="engine-pulse" />
        <circle cx="162" cy="120" r="4" fill="var(--accent)" className="engine-pulse" style={{ animationDelay: "0.4s" }} />
        <circle cx="120" cy="162" r="4" fill="var(--accent)" className="engine-pulse" style={{ animationDelay: "0.8s" }} />
        <circle cx="78" cy="120" r="4" fill="var(--accent)" className="engine-pulse" style={{ animationDelay: "1.2s" }} />

        {ENGINE_NODES.map((node) => (
          <g key={node.label}>
            <circle
              cx={node.cx}
              cy={node.cy}
              r="16"
              fill="var(--bg-elev)"
              stroke="var(--line-strong)"
              strokeWidth="1.5"
            />
            <circle cx={node.cx} cy={node.cy} r="18" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.35" className="animate-pulse-soft" />
            <text
              x={node.cx}
              y={node.cy + 4}
              textAnchor="middle"
              fill="var(--ink)"
              fontSize="10"
              fontWeight="700"
              className="mono"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function Home({ onNavigate }: Props) {
  return (
    <div className="space-y-14">
      <ScrollReveal>
        <section className="hero-stage glass-3d relative overflow-hidden rounded-3xl px-6 py-10 sm:px-12 sm:py-14">
          <div className="bg-hero-grid pointer-events-none absolute inset-0 opacity-35" />
          <div className="hero-grid-floor" />
          <div className="animate-orb-pulse pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[var(--accent)]/20 blur-3xl" />
          <div className="animate-float-reverse pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[var(--accent)]/18 blur-3xl" />
          <div className="animate-float-slow pointer-events-none absolute left-1/3 top-10 h-44 w-44 rounded-full bg-[var(--accent)]/16 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-5 lg:col-span-8">
              <div className="tilt-lift animate-fade-up inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--bg)]/85 px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-soft)] backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <span className="fa">معماری چهارموتوره · ۲۳ چارت زنده · مستند بر داده‌های واقعی</span>
              </div>

              <h1
                className="fa animate-fade-up text-[1.8rem] font-bold leading-[1.6] text-[var(--ink)] sm:text-[2.35rem]"
                style={{ animationDelay: "80ms" }}
              >
                مجموعه مستندات و پژوهش‌های ᗪᗩᖇᗩᑎᎥƳᗩ
              </h1>

              <p
                className="fa animate-fade-up max-w-2xl text-[1.04rem] leading-9 text-[var(--ink-soft)]"
                style={{ animationDelay: "150ms" }}
              >
                چهار جلد روایت، منطق محاسباتی، کارنامهٔ حسابرسی‌شدهٔ stage40.3 و پژوهش خوشه‌بندی موتور ۱؛
                به‌همراه داشبورد تعاملی ۱٬۸۲۸ معاملهٔ پژوهش stage40.2.
              </p>

              <div
                className="animate-fade-up flex flex-col gap-3 pt-2 sm:flex-row"
                style={{ animationDelay: "220ms" }}
              >
                <a
                  href={hrefFor("dashboard")}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate("dashboard");
                  }}
                  className="btn-3d group inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-6 py-3.5 text-center text-sm font-semibold text-[var(--bg-elev)]"
                >
                  <span>داشبورد تعاملی خوشه‌بندی (۱٬۸۲۸ معامله)</span>
                  <span className="arrow-slide arrow-slide-forward">←</span>
                </a>
                <a
                  href={hrefFor("vol-1")}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate("vol-1");
                  }}
                  className="btn-3d btn-3d-ghost group inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--bg)]/90 px-6 py-3.5 text-center text-sm font-semibold text-[var(--ink)]"
                >
                  <span>شروع مطالعه از جلد ۱</span>
                  <span className="arrow-slide arrow-slide-forward">←</span>
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-4">
              <Tilt3D className="w-full max-w-[240px]">
                <div className="glass-3d rounded-[2rem] px-3 py-4">
                  <EngineShowcase />
                </div>
              </Tilt3D>
            </div>
          </div>

          <div className="relative mt-10 grid grid-cols-2 gap-3 border-t border-[var(--line)] pt-7 lg:grid-cols-4">
            {HIGHLIGHTS.map((item, idx) => (
              <ScrollReveal key={item.label} delayMs={idx * 70}>
                <Tilt3D>
                  <div className="glass-3d rounded-2xl px-4 py-3.5">
                    <p className="tilt-lift ltr mono text-xl font-bold text-[var(--accent)] sm:text-2xl">{item.value}</p>
                    <p className="fa mt-1 text-xs leading-6 text-[var(--ink-soft)]">{item.label}</p>
                  </div>
                </Tilt3D>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="space-y-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="fa text-[1.45rem] font-bold text-[var(--ink)]">چهار جلد مستندات</h2>
              <p className="fa mt-1.5 text-[0.98rem] leading-8 text-[var(--ink-soft)]">
                هر کارت، اینفوگرافیک همان جلد را نشان می‌دهد و با یک کلیک به مطالعهٔ کامل می‌رسد.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {VOLUMES.map((volume, idx) => (
              <ScrollReveal key={volume.id} delayMs={idx * 80}>
                <Tilt3D className="h-full">
                  <a
                    href={hrefFor(volume.id)}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(volume.id);
                    }}
                    className="group glass-3d flex h-full flex-col rounded-2xl"
                  >
                    <div className="image-frame-3d image-sheen relative aspect-video overflow-hidden bg-[var(--bg-muted)]">
                      <img
                        src={volume.image}
                        alt={volume.imageAlt}
                        className="animate-live-image h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60" />
                      <span className="tilt-lift absolute right-3 top-3 rounded-full border border-white/25 bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                        {volume.badge}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between space-y-4 px-6 py-5">
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-3">
                          <span className="fa text-xs font-medium text-[var(--ink-faint)]">{volume.date}</span>
                        </div>
                        <h3 className="tilt-lift fa text-lg font-bold leading-8 text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                          {volume.title}
                        </h3>
                        <p className="fa text-[0.95rem] leading-8 text-[var(--ink-soft)]">{volume.summary}</p>
                      </div>

                      <div className="flex items-center gap-2 pt-1 text-sm font-semibold text-[var(--accent)]">
                        <span>مطالعهٔ کامل</span>
                        <span className="arrow-slide arrow-slide-forward">←</span>
                      </div>
                    </div>
                  </a>
                </Tilt3D>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="glass-3d relative overflow-hidden rounded-3xl px-6 py-8 sm:px-10">
          <div className="animate-orb-pulse pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-[var(--accent-soft)] blur-3xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <p className="fa text-xs font-semibold text-[var(--accent)]">پژوهش تعاملی</p>
              <h2 className="fa text-[1.35rem] font-bold leading-9 text-[var(--ink)]">
                داشبورد خوشه‌بندی موتور ۱
              </h2>
              <p className="fa max-w-2xl text-[1rem] leading-9 text-[var(--ink-soft)]">
                نقشهٔ PCA با چهار خوشهٔ K-Means و نمای برنده‌ها در برابر بازنده‌ها، فیلتر چارت، جدول‌های
                Train و OOS، و نقشهٔ حرارتی Z-Score برای تمام ۱٬۸۲۸ معاملهٔ واقعی.
              </p>
            </div>
            <a
              href={hrefFor("dashboard")}
              onClick={(event) => {
                event.preventDefault();
                onNavigate("dashboard");
              }}
              className="btn-3d group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-6 py-3.5 text-sm font-semibold text-[var(--bg-elev)]"
            >
              <span>ورود به داشبورد ۱٬۸۲۸ معامله</span>
              <span className="arrow-slide arrow-slide-forward">←</span>
            </a>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
