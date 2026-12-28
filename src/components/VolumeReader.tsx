import { useMemo, useState } from "react";
import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { hrefFor } from "../lib/routes";
import type { RouteId } from "../lib/types";
import { splitVolume3Markdown } from "../lib/vol3Markdown";
import { VOLUME_BY_ID, VOLUMES, type VolumeId } from "../lib/volumes";
import { Lightbox } from "./Lightbox";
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
  const index = VOLUMES.findIndex((item) => item.id === volumeId);
  const previous = index > 0 ? VOLUMES[index - 1] : null;
  const next = index < VOLUMES.length - 1 ? VOLUMES[index + 1] : null;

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
      <div className="overflow-x-auto">
        <table>{children}</table>
      </div>
    ),
    code: ({ children, className }) => (
      <code className={className} dir="ltr">
        {children}
      </code>
    ),
  };

  return (
    <div className="space-y-8">
      <figure className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)]">
        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          className="block w-full cursor-zoom-in"
          aria-label={`بزرگ‌نمایی اینفوگرافیک ${volume.badge}`}
        >
          <img src={volume.image} alt={volume.imageAlt} className="aspect-video w-full object-cover" />
        </button>
        <figcaption className="fa px-4 py-3 text-sm text-[var(--ink-faint)]">
          برای خواندن جزئیات اینفوگرافیک، روی تصویر بزنید.
        </figcaption>
      </figure>

      <article className={`guide-prose mx-auto ${volumeId === "vol-3" ? "max-w-[980px]" : "max-w-[860px]"}`}>
        {vol3Segments ? (
          vol3Segments.map((segment, index) =>
            segment.type === "markdown" ? (
              <ReactMarkdown key={`md-${index}`} remarkPlugins={[remarkGfm]} components={components}>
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

      <nav className="mx-auto grid max-w-[860px] gap-3 sm:grid-cols-2" aria-label="پیمایش جلدها">
        {previous ? (
          <a
            href={hrefFor(previous.id)}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(previous.id);
            }}
            className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-4 py-4 transition hover:bg-[var(--bg-muted)]"
          >
            <p className="fa text-xs text-[var(--ink-faint)]">جلد قبلی</p>
            <p className="fa mt-1 font-semibold text-[var(--ink)]">
              {previous.badge}: {previous.title}
            </p>
          </a>
        ) : (
          <div />
        )}
        {next ? (
          <a
            href={hrefFor(next.id)}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(next.id);
            }}
            className="rounded-xl border border-[var(--line)] bg-[var(--bg-elev)] px-4 py-4 text-left transition hover:bg-[var(--bg-muted)] sm:text-right"
          >
            <p className="fa text-xs text-[var(--ink-faint)]">جلد بعدی</p>
            <p className="fa mt-1 font-semibold text-[var(--ink)]">
              {next.badge}: {next.title}
            </p>
          </a>
        ) : (
          <a
            href={hrefFor("dashboard")}
            onClick={(event) => {
              event.preventDefault();
              onNavigate("dashboard");
            }}
            className="rounded-xl border border-[var(--ink)] bg-[var(--ink)] px-4 py-4 text-[var(--bg-elev)] transition hover:opacity-90"
          >
            <p className="fa text-xs opacity-80">ادامهٔ پژوهش</p>
            <p className="fa mt-1 font-semibold">داشبورد تعاملی خوشه‌بندی</p>
          </a>
        )}
      </nav>

      {volumeId === "vol-4" ? (
        <div className="mx-auto max-w-[860px] rounded-2xl border border-[var(--line)] bg-[var(--bg-elev)] px-5 py-6">
          <p className="fa text-[1.02rem] leading-8 text-[var(--ink-soft)]">
            برای دیدن نقشه، جدول‌ها و تمام ۱٬۸۲۸ معاملهٔ پژوهش stage40.2 به‌صورت تعاملی، داشبورد خوشه‌بندی را باز کنید.
          </p>
          <a
            href={hrefFor("dashboard")}
            onClick={(event) => {
              event.preventDefault();
              onNavigate("dashboard");
            }}
            className="mt-4 inline-flex items-center justify-center rounded-lg bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-[var(--bg-elev)]"
          >
            داشبورد تعاملی خوشه‌بندی
          </a>
        </div>
      ) : null}

      {zoomOpen ? (
        <Lightbox src={volume.image} alt={volume.imageAlt} onClose={() => setZoomOpen(false)} />
      ) : null}
    </div>
  );
}
