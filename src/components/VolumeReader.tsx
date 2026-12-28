import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { hrefFor } from "../lib/routes";
import type { RouteId } from "../lib/types";
import { splitVolume3Markdown } from "../lib/vol3Markdown";
import { VOLUME_BY_ID, VOLUMES, type VolumeId } from "../lib/volumes";
import { Lightbox } from "./Lightbox";
import { ScrollReveal } from "./ScrollReveal";
import { Tilt3D } from "./Tilt3D";
import { EngineComparisonChart } from "./vol3/EngineComparisonChart";
import { MonthlyReturnsChart } from "./vol3/MonthlyReturnsChart";
import { WindowPerformanceExplorer } from "./vol3/WindowPerformanceExplorer";

const CANVAS_URL =
  "https://cursor.com/canvas/store-78fb1975-400e-403b-9bdf-a16a90277bc9/c992cdbd-95ce-433b-a70c-38d040cc7d38";

type Props = {
  volumeId: VolumeId;
  onNavigate: (route: RouteId) => void;
};

function isDashboardHref(href: string | undefined): boolean {
  if (!href) return false;
  return href === "#dashboard" || href === CANVAS_URL || href.includes("cursor.com/canvas/");
}

export function VolumeReader({ volumeId, onNavigate }: Props) {
  const volume = VOLUME_BY_ID[volumeId];
  const [zoomOpen, setZoomOpen] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  const index = VOLUMES.findIndex((item) => item.id === volumeId);
  const previous = index > 0 ? VOLUMES[index - 1] : null;
  const next = index < VOLUMES.length - 1 ? VOLUMES[index + 1] : null;

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [volumeId]);

  const preparedMarkdown = useMemo(
    () => volume.markdown.replaceAll(CANVAS_URL, "#dashboard"),
    [volume.markdown],
  );
  const vol3Segments = useMemo(
    () => (volumeId === "vol-3" ? splitVolume3Markdown(preparedMarkdown) : null),
    [preparedMarkdown, volumeId],
  );

  const components: Components = {
    a: ({ href, children }) => {
      const dashboard = isDashboardHref(href);
      return (
        <a
          href={dashboard ? hrefFor("dashboard") : href}
          target={dashboard ? undefined : "_blank"}
          rel={dashboard ? undefined : "noreferrer"}
          onClick={(event) => {
            if (!dashboard) return;
            event.preventDefault();
            onNavigate("dashboard");
          }}
        >
          {children}
        </a>
      );
    },
    table: ({ children }) => (
      <div className="overflow-x-auto rounded-xl border border-[var(--line)]">
        <table className="!my-0">{children}</table>
      </div>
    ),
    code: ({ children, className }) => (
      <code className={className} dir="ltr">
        {children}
      </code>
    ),
  };

  return (
    <div className="space-y-9">
      {/* نوار پیشرفت مطالعه در بالای صفحه */}
      {createPortal(
        <div className="fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent">
          <div
            className="h-full bg-[var(--accent)] transition-[width] duration-150 ease-out"
            style={{ width: `${readProgress}%` }}
          />
        </div>,
        document.body,
      )}

      {/* تصویر متحرک بالای هر جلد با حرکت ۸–۱۰ ثانیه‌ای و دکمه شناور بزرگ‌نمایی */}
      <ScrollReveal>
        <Tilt3D>
          <figure className="group glass-3d image-frame-3d rounded-3xl">
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              className="image-sheen relative block w-full cursor-zoom-in overflow-hidden"
              aria-label={`بزرگ‌نمایی اینفوگرافیک ${volume.badge}`}
            >
              <img
                src={volume.image}
                alt={volume.imageAlt}
                className="animate-live-image aspect-video w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />
              <div className="tilt-lift absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                <span>بزرگ‌نمایی اینفوگرافیک</span>
                <span>⤢</span>
              </div>
              <span className="tilt-lift absolute right-4 top-4 rounded-full border border-white/25 bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                {volume.badge}
              </span>
            </button>
            <figcaption className="fa flex items-center justify-between px-5 py-3 text-xs text-[var(--ink-faint)] sm:text-sm">
              <span>برای خواندن جزئیات اینفوگرافیک، روی تصویر بزنید.</span>
              <span className="hidden sm:inline">{volume.date}</span>
            </figcaption>
          </figure>
        </Tilt3D>
      </ScrollReveal>

      {/* متن مستندات */}
      <article className={`guide-prose mx-auto ${volumeId === "vol-3" ? "max-w-[980px]" : "max-w-[860px]"}`}>
        {vol3Segments ? (
          vol3Segments.map((segment, segIndex) =>
            segment.type === "markdown" ? (
              <ReactMarkdown key={`md-${segIndex}`} remarkPlugins={[remarkGfm]} components={components}>
                {segment.text}
              </ReactMarkdown>
            ) : segment.id === "windows" ? (
              <WindowPerformanceExplorer key="chart-windows" />
            ) : segment.id === "monthly" ? (
              <MonthlyReturnsChart key="chart-monthly" />
            ) : (
              <EngineComparisonChart key="chart-engines" />
            ),
          )
        ) : (
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
            {preparedMarkdown}
          </ReactMarkdown>
        )}
      </article>

      {/* لینک‌های پویا برای پیمایش بین جلدها */}
      <ScrollReveal>
        <nav className="mx-auto grid max-w-[860px] gap-4 sm:grid-cols-2" aria-label="پیمایش جلدها">
          {previous ? (
            <Tilt3D>
              <a
                href={hrefFor(previous.id)}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(previous.id);
                }}
                className="group glass-3d block rounded-2xl px-5 py-4"
              >
                <p className="fa flex items-center gap-1.5 text-xs text-[var(--ink-faint)]">
                  <span className="arrow-slide arrow-slide-back">→</span>
                  <span>جلد قبلی</span>
                </p>
                <p className="tilt-lift fa mt-1.5 font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  {previous.badge}: {previous.title}
                </p>
              </a>
            </Tilt3D>
          ) : (
            <div />
          )}

          {next ? (
            <Tilt3D>
              <a
                href={hrefFor(next.id)}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(next.id);
                }}
                className="group glass-3d block rounded-2xl px-5 py-4 text-left sm:text-right"
              >
                <p className="fa flex items-center justify-end gap-1.5 text-xs text-[var(--ink-faint)] sm:justify-start">
                  <span>جلد بعدی</span>
                  <span className="arrow-slide arrow-slide-forward">←</span>
                </p>
                <p className="tilt-lift fa mt-1.5 font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  {next.badge}: {next.title}
                </p>
              </a>
            </Tilt3D>
          ) : (
            <Tilt3D>
              <a
                href={hrefFor("dashboard")}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate("dashboard");
                }}
                className="btn-3d group block rounded-2xl border border-[var(--ink)] bg-[var(--ink)] px-5 py-4 text-[var(--bg-elev)]"
              >
                <p className="fa flex items-center gap-1.5 text-xs opacity-80">
                  <span>ادامهٔ پژوهش</span>
                  <span className="arrow-slide arrow-slide-forward">←</span>
                </p>
                <p className="fa mt-1.5 font-semibold">داشبورد تعاملی خوشه‌بندی</p>
              </a>
            </Tilt3D>
          )}
        </nav>
      </ScrollReveal>

      {volumeId === "vol-4" ? (
        <ScrollReveal>
          <div className="glass-3d mx-auto max-w-[860px] rounded-2xl px-6 py-6">
            <p className="fa text-[1.02rem] leading-8 text-[var(--ink-soft)]">
              برای دیدن نقشه، جدول‌ها و تمام ۱٬۸۲۸ معاملهٔ پژوهش stage40.2 به‌صورت تعاملی، داشبورد خوشه‌بندی را باز کنید.
            </p>
            <a
              href={hrefFor("dashboard")}
              onClick={(event) => {
                event.preventDefault();
                onNavigate("dashboard");
              }}
              className="btn-3d group mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[var(--bg-elev)]"
            >
              <span>داشبورد تعاملی خوشه‌بندی</span>
              <span className="arrow-slide arrow-slide-forward">←</span>
            </a>
          </div>
        </ScrollReveal>
      ) : null}

      {zoomOpen ? (
        <Lightbox src={volume.image} alt={volume.imageAlt} onClose={() => setZoomOpen(false)} />
      ) : null}
    </div>
  );
}
