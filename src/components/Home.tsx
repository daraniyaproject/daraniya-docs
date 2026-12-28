import { hrefFor } from "../lib/routes";
import type { RouteId } from "../lib/types";
import { VOLUMES } from "../lib/volumes";

type Props = {
  onNavigate: (route: RouteId) => void;
};

export function Home({ onNavigate }: Props) {
  return (
    <div className="space-y-12">
      <section className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] px-5 py-8 sm:px-10 sm:py-12">
        <p className="fa text-sm font-medium text-[var(--ink-faint)]">
          معماری چهارموتوره · ۲۳ چارت زنده · مستند بر داده‌های واقعی
        </p>
        <h1 className="fa mt-3 text-[1.7rem] font-bold leading-[1.7] text-[var(--ink)] sm:text-[2.15rem]">
          مجموعه مستندات و پژوهش‌های ᗪᗩᖇᗩᑎᎥƳᗩ
        </h1>
        <p className="fa mt-4 max-w-3xl text-[1.05rem] leading-9 text-[var(--ink-soft)]">
          چهار جلد روایت، منطق محاسباتی، کارنامهٔ حسابرسی‌شدهٔ stage40.3 و پژوهش خوشه‌بندی موتور ۱؛ به‌همراه
          داشبورد تعاملی ۱٬۸۲۸ معاملهٔ پژوهش stage40.2. سبد چهارموتوره در دو سال مشترک ۲۰۲۵–۲۰۲۶ بازده سادهٔ
          +391.86% و ضریب سودآوری 1.65 ساخته است.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={hrefFor("dashboard")}
            onClick={(event) => {
              event.preventDefault();
              onNavigate("dashboard");
            }}
            className="inline-flex items-center justify-center rounded-lg bg-[var(--ink)] px-5 py-3 text-center text-sm font-semibold text-[var(--bg-elev)] transition hover:opacity-90"
          >
            داشبورد تعاملی خوشه‌بندی (۱٬۸۲۸ معامله)
          </a>
          <a
            href={hrefFor("vol-1")}
            onClick={(event) => {
              event.preventDefault();
              onNavigate("vol-1");
            }}
            className="inline-flex items-center justify-center rounded-lg border border-[var(--line-strong)] bg-[var(--bg)] px-5 py-3 text-center text-sm font-semibold text-[var(--ink)] transition hover:bg-[var(--bg-muted)]"
          >
            شروع مطالعه از جلد ۱
          </a>
        </div>
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="fa text-[1.35rem] font-bold text-[var(--ink)]">چهار جلد مستندات</h2>
          <p className="fa mt-2 text-[0.98rem] leading-8 text-[var(--ink-soft)]">
            هر کارت، اینفوگرافیک همان جلد را نشان می‌دهد و با یک کلیک به مطالعهٔ کامل می‌رسد.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {VOLUMES.map((volume) => (
            <a
              key={volume.id}
              href={hrefFor(volume.id)}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(volume.id);
              }}
              className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] transition hover:border-[var(--line-strong)]"
            >
              <div className="aspect-video overflow-hidden bg-[var(--bg-muted)]">
                <img
                  src={volume.image}
                  alt={volume.imageAlt}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="space-y-3 px-5 py-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full border border-[var(--line-strong)] px-2.5 py-1 text-xs font-semibold text-[var(--ink)]">
                    {volume.badge}
                  </span>
                  <span className="fa text-xs text-[var(--ink-faint)]">{volume.date}</span>
                </div>
                <h3 className="fa text-lg font-bold leading-8 text-[var(--ink)]">{volume.title}</h3>
                <p className="fa text-[0.95rem] leading-8 text-[var(--ink-soft)]">{volume.summary}</p>
                <p className="fa text-sm font-semibold text-[var(--accent)]">مطالعهٔ کامل</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] px-5 py-7 sm:px-8">
        <p className="fa text-sm font-medium text-[var(--ink-faint)]">پژوهش تعاملی</p>
        <h2 className="fa mt-2 text-[1.3rem] font-bold leading-9 text-[var(--ink)]">
          داشبورد خوشه‌بندی موتور ۱
        </h2>
        <p className="fa mt-3 max-w-3xl text-[1.02rem] leading-9 text-[var(--ink-soft)]">
          نقشهٔ PCA با چهار خوشهٔ K-Means و نمای برنده‌ها در برابر بازنده‌ها، فیلتر چارت، جدول‌های
          Train و OOS، و نقشهٔ حرارتی Z-Score برای تمام ۱٬۸۲۸ معاملهٔ واقعی.
        </p>
        <a
          href={hrefFor("dashboard")}
          onClick={(event) => {
            event.preventDefault();
            onNavigate("dashboard");
          }}
          className="mt-5 inline-flex items-center justify-center rounded-lg bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[var(--bg-elev)] transition hover:opacity-90"
        >
          ورود به داشبورد ۱٬۸۲۸ معامله
        </a>
      </section>
    </div>
  );
}
