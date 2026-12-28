import { hrefFor } from "../lib/routes";
import type { RouteId } from "../lib/types";
import { VOLUMES } from "../lib/volumes";

type Props = {
  onNavigate: (route: RouteId) => void;
};

const HIGHLIGHTS = [
  { value: "+391.86%", label: "بازده ساده سبد چهارموتوره (۲۰۲۵–۲۰۲۶)" },
  { value: "1.65", label: "ضریب سودآوری (Profit Factor)" },
  { value: "1,828", label: "معامله واقعی در پژوهش خوشه‌بندی" },
  { value: "23", label: "چارت زنده و تعاملی مستند" },
];

export function Home({ onNavigate }: Props) {
  return (
    <div className="space-y-14">
      {/* بخش ورود (Hero) با پس‌زمینه پویا و گرافیک متحرک */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] px-6 py-10 shadow-sm sm:px-12 sm:py-14">
        {/* شبکه هندسی و هاله‌های نوری متحرک */}
        <div className="bg-hero-grid pointer-events-none absolute inset-0 opacity-45" />
        <div className="animate-float-slow pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[var(--accent-soft)] blur-3xl" />
        <div className="animate-float-reverse pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[var(--accent-soft)] opacity-70 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--bg)]/85 px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-soft)] backdrop-blur">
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
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-6 py-3.5 text-center text-sm font-semibold text-[var(--bg-elev)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:opacity-92"
              >
                <span>داشبورد تعاملی خوشه‌بندی (۱٬۸۲۸ معامله)</span>
                <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span>
              </a>
              <a
                href={hrefFor("vol-1")}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate("vol-1");
                }}
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--bg)]/90 px-6 py-3.5 text-center text-sm font-semibold text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:bg-[var(--bg-muted)]"
              >
                <span>شروع مطالعه از جلد ۱</span>
                <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span>
              </a>
            </div>
          </div>

          {/* گرافیک SVG زنده معماری چهارموتوره */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-center">
            <div className="relative h-56 w-56">
              <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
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

                <circle cx="120" cy="120" r="24" fill="var(--accent-soft)" className="animate-pulse-soft" />
                <circle cx="120" cy="120" r="12" fill="var(--accent)" />

                {[
                  { cx: 120, cy: 28, label: "E1" },
                  { cx: 212, cy: 120, label: "E2" },
                  { cx: 120, cy: 212, label: "E3" },
                  { cx: 28, cy: 120, label: "E4" },
                ].map((node) => (
                  <g key={node.label}>
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r="16"
                      fill="var(--bg-elev)"
                      stroke="var(--line-strong)"
                      strokeWidth="1.5"
                    />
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
          </div>
        </div>

        {/* نوار آمار کلیدی */}
        <div className="relative mt-10 grid grid-cols-2 gap-3 border-t border-[var(--line)] pt-7 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              className="animate-fade-up rounded-2xl border border-[var(--line)] bg-[var(--bg)]/75 px-4 py-3.5 backdrop-blur-sm transition-transform duration-200 hover:-translate-y-0.5"
              style={{ animationDelay: `${260 + idx * 70}ms` }}
            >
              <p className="ltr mono text-xl font-bold text-[var(--accent)] sm:text-2xl">{item.value}</p>
              <p className="fa mt-1 text-xs leading-6 text-[var(--ink-soft)]">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* کارت‌های چهار جلد مستندات با تصاویر متحرک */}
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
            <a
              key={volume.id}
              href={hrefFor(volume.id)}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(volume.id);
              }}
              style={{ animationDelay: `${idx * 90}ms` }}
              className="group animate-fade-up flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--accent)] hover:shadow-lg"
            >
              <div className="image-sheen relative aspect-video overflow-hidden bg-[var(--bg-muted)]">
                <img
                  src={volume.image}
                  alt={volume.imageAlt}
                  className="animate-ken-burns h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-35" />
                <span className="absolute right-3 top-3 rounded-full border border-white/25 bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  {volume.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between space-y-4 px-6 py-5">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="fa text-xs font-medium text-[var(--ink-faint)]">{volume.date}</span>
                  </div>
                  <h3 className="fa text-lg font-bold leading-8 text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    {volume.title}
                  </h3>
                  <p className="fa text-[0.95rem] leading-8 text-[var(--ink-soft)]">{volume.summary}</p>
                </div>

                <div className="flex items-center gap-2 pt-1 text-sm font-semibold text-[var(--accent)]">
                  <span>مطالعهٔ کامل</span>
                  <span className="transition-transform duration-200 group-hover:-translate-x-1.5">←</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* بنر پایانی داشبورد */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--bg-elev)] px-6 py-8 shadow-sm sm:px-10">
        <div className="animate-float-slow pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-[var(--accent-soft)] blur-3xl" />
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
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-6 py-3.5 text-sm font-semibold text-[var(--bg-elev)] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-92"
          >
            <span>ورود به داشبورد ۱٬۸۲۸ معامله</span>
            <span className="transition-transform duration-200 group-hover:-translate-x-1">←</span>
          </a>
        </div>
      </section>
    </div>
  );
}
