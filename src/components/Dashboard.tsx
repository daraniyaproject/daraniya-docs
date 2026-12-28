import { useMemo, useState } from "react";
import {
  charts,
  clusterRollups,
  clusterTitle,
  gmm6,
  km2,
  km4,
  separation,
  totalsFromMeta,
  webData,
} from "../lib/data";
import { fmtInt, fmtPct, fmtPf, fmtR, fmtShare, fmtSigned, fmtWr } from "../lib/format";
import { CLUSTER_COLORS } from "../lib/palette";
import type { ClusterRecord, PeriodFilter, ViewMode } from "../lib/types";
import { Callout } from "./Callout";
import { DataTable } from "./DataTable";
import { GroupedBars } from "./GroupedBars";
import { HorizontalBars } from "./HorizontalBars";
import { PcaMap } from "./PcaMap";
import { Section } from "./Section";
import { Segmented } from "./Segmented";
import { ZHeatmap } from "./ZHeatmap";

type Props = {
  dark: boolean;
};

const TABLE_COLS = [
  "Cluster",
  "Train N",
  "Train WR",
  "Train PF",
  "Train Avg R",
  "OOS N",
  "OOS WR",
  "OOS PF",
  "OOS Avg R",
  "OOS Net %",
];

function modelRow(label: string, cluster: ClusterRecord): string[] {
  const emptyOos = cluster.oos.N === 0;
  return [
    label,
    fmtInt(cluster.train.N),
    fmtWr(cluster.train.WR),
    fmtPf(cluster.train.PF),
    fmtSigned(cluster.train.AvgR, 3),
    emptyOos ? "0" : fmtInt(cluster.oos.N),
    emptyOos ? "—" : fmtWr(cluster.oos.WR),
    emptyOos ? "—" : fmtPf(cluster.oos.PF),
    emptyOos ? "—" : fmtSigned(cluster.oos.AvgR, 3),
    emptyOos ? "—" : fmtPct(cluster.oos.NetPct, 2),
  ];
}

export function Dashboard({ dark }: Props) {
  const [view, setView] = useState<ViewMode>("clusters");
  const [period, setPeriod] = useState<PeriodFilter>("all");
  const [chartIdx, setChartIdx] = useState<number | "all">("all");
  const rollups = useMemo(() => clusterRollups(), []);
  const totals = totalsFromMeta();
  const cosine = separation.centroid_max_cosine_sim[0];
  const auc = separation.separate_gmm_oos_auc;

  const shown = webData.trades.filter((t) => {
    const periodOk = period === "all" || (period === "oos" ? t[4] === 1 : t[4] === 0);
    const chartOk = chartIdx === "all" || t[6] === chartIdx;
    return periodOk && chartOk;
  }).length;

  return (
    <div className="space-y-14">
      <Section heading="نمای کلی و حکم نهایی">
        <p className="fa text-[1.05rem] leading-9 text-[var(--ink-soft)]">
          این داشبورد پژوهش خوشه‌بندی روی ۱٬۸۲۸ معاملهٔ موتور ۱ در نسخهٔ stage40.2 است (۱٬۰۲۸ معامله در Train و
          ۸۰۰ معامله در OOS). نسخهٔ زندهٔ امروز موتور ۱، stage40.3 است؛ برنده‌ها و بازنده‌های همین پژوهش در همان
          خوشه‌های ویژگی‌های لحظهٔ ورود کنار هم می‌نشینند و هیچ خوشهٔ زیان‌دهِ پایداری پیدا نمی‌شود.
        </p>
        <p className="fa text-[1.02rem] leading-9 text-[var(--ink-soft)]">
          خوشه‌ها حال‌وهوای بازار را در لحظهٔ ورود روایت می‌کنند، نه مرز میان سود و زیان را. هر خوشهٔ
          K-Means و GMM K=6 که در دورهٔ بیرون از نمونه ظاهر می‌شود، با ضریب سود بالاتر از ۱٫۰ بسته
          می‌شود؛ پس ضررها در همان جمعی نشسته‌اند که سود را می‌سازد.
        </p>
        <div className="ltr grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Metric value="1,828" label="Total Trades" detail="clustering study, stage40.2" />
          <Metric value="0" label="Persistent Losing Clusters" detail="None negative in both Train and OOS" />
          <Metric
            value={cosine.toFixed(3)}
            label="Winner/Loser Centroid Cosine"
            detail={`Second pair ${separation.centroid_max_cosine_sim[1].toFixed(3)}`}
          />
          <Metric value={auc.toFixed(3)} label="OOS Separation AUC" detail="0.500 is chance" />
        </div>
        <Callout>
          حکم نهایی این است که موتور ۱ خوشهٔ سمیِ قابل‌حذف ندارد. چهار محلهٔ ورود، هم در آموزش و هم در
          آزمون ندیده، سودآور مانده‌اند.
        </Callout>
      </Section>

      <Section heading="نقشهٔ دوبعدی معاملات در فضای PCA">
        <p className="fa text-[1.02rem] leading-9 text-[var(--ink-soft)]">
          این نقشه هر ۱٬۸۲۸ معاملهٔ واقعی را روی دو مؤلفهٔ اصلی نشان می‌دهد. PCA فقط روی ۱٬۰۲۸ معاملهٔ
          Train برازش شده و سپس روی همهٔ معاملات اعمال شده است. محور افقی ۲۳٫۴۳٪ و محور عمودی ۱۲٫۵۷٪ از
          واریانس را توضیح می‌دهند.
        </p>
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <Segmented
              ariaLabel="Map view"
              value={view}
              onChange={setView}
              options={[
                { value: "clusters", label: "K-Means (4 Clusters)" },
                { value: "outcome", label: "Winners vs Losers" },
              ]}
            />
            <Segmented
              ariaLabel="Period"
              value={period}
              onChange={setPeriod}
              options={[
                { value: "all", label: "All Trades (1,828)" },
                { value: "oos", label: "OOS Only (800)" },
                { value: "train", label: "Train Only (1,028)" },
              ]}
            />
            <label className="ltr inline-flex items-center gap-2 text-xs text-[var(--ink-soft)]">
              Chart
              <select
                value={chartIdx === "all" ? "all" : String(chartIdx)}
                onChange={(e) => setChartIdx(e.target.value === "all" ? "all" : Number(e.target.value))}
                className="h-9 rounded-md border border-[var(--line-strong)] bg-[var(--bg-elev)] px-2 text-xs text-[var(--ink)]"
              >
                <option value="all">All 10 Charts</option>
                {charts.map((name, i) => (
                  <option key={name} value={i}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {view === "clusters" ? (
            <div className="ltr flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-[var(--ink-soft)]">
              {["C0 colored CRS", "C1 gray CRS", "C2 trend extension", "C3 deeper pullback"].map(
                (name, i) => (
                  <span key={name} className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: CLUSTER_COLORS[i] }} />
                    {name}
                  </span>
                ),
              )}
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rotate-45 border border-[var(--ink)] bg-[var(--bg-elev)]" />
                Cluster centroid (C0–C3)
              </span>
            </div>
          ) : (
            <div className="ltr flex flex-wrap gap-x-4 gap-y-2 text-[12px] text-[var(--ink-soft)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
                Winner
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#DC2626]" />
                Loser
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-[var(--ink)]" />
                Winner centroid (W0–W1)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 border-2 border-[var(--ink)]" />
                Loser centroid (L0–L3)
              </span>
            </div>
          )}
          <PcaMap view={view} period={period} chartIdx={chartIdx} />
          <p className="ltr mono text-[12px] text-[var(--ink-faint)]">
            Showing {fmtInt(shown)} of 1,828 real trades
            {chartIdx === "all" ? "" : ` · ${charts[chartIdx]}`}.
          </p>
        </div>
        <p className="fa text-[1.02rem] leading-9 text-[var(--ink-soft)]">
          {view === "clusters"
            ? "چهار خوشه هر کدام گوشه‌ای از نقشه را گرفته‌اند؛ خوشه‌بندی ویژگی‌های ورود دقیقاً همین تفاوت موقعیت را پیدا می‌کند."
            : "مرکزهای سودده W0 و W1 کنار مرکزهای زیان‌ده نشسته‌اند. در فضای کامل ۱۹ ویژگی، شباهت کسینوسی نزدیک‌ترین مرکزهای سود و زیان ۰٫۹۷۰ و ۰٫۸۱۴ است و مدلی که برای جدا کردنشان آموزش دیده، بیرون از نمونه فقط به AUC برابر ۰٫۵۳۷ می‌رسد."}{" "}
          همهٔ نقطه‌ها، مرکزها و عددهای این صفحه از کل معاملات واقعی آمده‌اند.
        </p>
      </Section>

      <Section heading="کارنامهٔ خوشه‌ها در Train و OOS">
        <p className="fa text-[1.02rem] leading-9 text-[var(--ink-soft)]">
          نمودار ضریب سود، PF هر خوشهٔ K-Means را در Train و OOS کنار هم می‌گذارد، و نمودار بازده، بازده
          خالص همان خوشه‌ها را در OOS نشان می‌دهد. همهٔ خوشه‌ها بالای خط سربه‌سر می‌مانند.
        </p>
        <div className="grid gap-4 lg:grid-cols-2">
          <GroupedBars
            labels={["C0", "C1", "C2", "C3"]}
            series={[
              { name: "Train PF", color: "#64748B", values: km4.map((c) => c.train.PF) },
              { name: "OOS PF", color: "#1D4ED8", values: km4.map((c) => c.oos.PF) },
            ]}
            format={(v) => v.toFixed(2)}
            reference={{ value: 1, label: "PF = 1.0" }}
          />
          <HorizontalBars
            title="OOS Net Return (%)"
            bars={[
              { label: "C0", value: 77.91, display: "+77.91%", color: CLUSTER_COLORS[0] },
              { label: "C2", value: 70.42, display: "+70.42%", color: CLUSTER_COLORS[2] },
              { label: "C1", value: 37.96, display: "+37.96%", color: CLUSTER_COLORS[1] },
              { label: "C3", value: 9.82, display: "+9.82%", color: CLUSTER_COLORS[3] },
            ]}
          />
        </div>
        <h3 className="ltr text-sm font-semibold text-[var(--ink)]">K-Means K=4</h3>
        <DataTable
          columns={TABLE_COLS}
          rows={km4.map((c) => modelRow(clusterTitle(c), c))}
        />
        <h3 className="ltr text-sm font-semibold text-[var(--ink)]">K-Means K=2</h3>
        <DataTable
          columns={TABLE_COLS}
          rows={km2.map((c) => modelRow(`K-Means K=2, C${c.cluster}`, c))}
        />
        <h3 className="ltr text-sm font-semibold text-[var(--ink)]">GMM K=6</h3>
        <DataTable
          columns={TABLE_COLS}
          rows={gmm6.map((c) => modelRow(`GMM K=6, C${c.cluster}`, c))}
        />
        <p className="fa text-[1.02rem] leading-9 text-[var(--ink-soft)]">
          خوشهٔ C1 در GMM K=6 گروه کوچکی از ۱۴ معامله در Train است و هیچ معامله‌ای در OOS نمی‌گیرد، پس
          نتیجهٔ بیرون از نمونه ندارد. خوشهٔ C5 در Train تقریباً سربه‌سر است (PF برابر ۱٫۰۰۳) و در OOS
          سودده می‌شود (PF برابر ۲٫۵۲۶).
        </p>
      </Section>

      <Section heading="سیمای هر خوشه در ویژگی‌های ورود">
        <p className="fa text-[1.02rem] leading-9 text-[var(--ink-soft)]">
          نقشهٔ حرارتی میانگین Z-Score هر ویژگی را در چهار خوشه نشان می‌دهد. آبی یعنی بالاتر از میانگین
          Train و قرمز یعنی پایین‌تر از آن. این رنگ‌ها خوب یا بد بودن را نمی‌گویند؛ فقط فاصله از حالت
          عادی را اندازه می‌گیرند.
        </p>
        <ZHeatmap dark={dark} />
        <p className="fa text-[1.02rem] leading-9 text-[var(--ink-soft)]">
          خوشهٔ C0 کندل رنگی با CRS هم‌جهت است. خوشهٔ C1 کندل خاکستری CRS است. خوشهٔ C2 امتداد نیرومند
          روند است و خوشهٔ C3 پولبک عمیق‌تر. این‌ها تفاوت موقعیت ورودند، و در هر موقعیت هم سود هست و هم
          زیان.
        </p>
        <div className="grid gap-4 lg:grid-cols-2">
          <GroupedBars
            labels={["C0", "C1", "C2", "C3"]}
            series={[
              { name: "Trade Share %", color: "#64748B", values: rollups.map((c) => Number(c.tradeShare.toFixed(1))) },
              { name: "Net R Share %", color: "#1D4ED8", values: rollups.map((c) => Number(c.netRShare.toFixed(1))) },
              { name: "Live Net % Share", color: "#0F766E", values: rollups.map((c) => Number(c.liveShare.toFixed(1))) },
            ]}
            format={(v) => `${v.toFixed(1)}%`}
          />
          <GroupedBars
            labels={["C0", "C1", "C2", "C3"]}
            series={[
              { name: "Train Net R", color: "#64748B", values: rollups.map((c) => Number(c.trainR.toFixed(1))) },
              { name: "OOS Net R", color: "#1D4ED8", values: rollups.map((c) => Number(c.oosR.toFixed(1))) },
              { name: "Total Net R", color: "#0F766E", values: rollups.map((c) => Number(c.netR.toFixed(1))) },
            ]}
            format={(v) => `+${v.toFixed(1)}R`}
          />
        </div>
        <p className="fa text-[1.02rem] leading-9 text-[var(--ink-soft)]">
          نمودار سمت چپ سهم هر خوشه از تعداد معاملات را در برابر سهمش از برآیند کل نشان می‌دهد، و نمودار
          سمت راست برآیند دقیق R هر خوشه را به تفکیک Train، OOS و مجموع کل کنار هم می‌گذارد. دو خوشهٔ C0
          و C2 با ۴۲٫۲٪ از تعداد معاملات، ۶۵٫۴٪ از کل R سود سیستم را می‌سازند.
        </p>
        <DataTable
          columns={[
            "Cluster",
            "Trades (Share)",
            "Total Net R (Share)",
            "Train R",
            "OOS R",
            "Avg R",
            "Live Net % (Share)",
          ]}
          rows={[
            ...[rollups[0], rollups[2], rollups[1], rollups[3]].map((c) => [
              clusterTitle(km4[c.id]),
              `${fmtInt(c.n)} (${fmtShare(c.tradeShare)})`,
              `${fmtR(c.netR)} (${fmtShare(c.netRShare)})`,
              fmtR(c.trainR),
              fmtR(c.oosR),
              fmtR(c.avgR, 3),
              `${fmtPct(c.liveNetPct, 1)} (${fmtShare(c.liveShare)})`,
            ]),
            [
              "Total",
              `${fmtInt(totals.n)} (100%)`,
              `${fmtR(totals.totalR)} (100%)`,
              fmtR(totals.trainR),
              fmtR(totals.oosR),
              fmtR(totals.avgR, 3),
              `${fmtPct(totals.totalLive, 1)} (100%)`,
            ],
          ]}
        />
        <Callout>
          حذف هر کدام از چهار خوشه، بخشی از سود آزموده‌شده را کنار می‌گذارد. ضررها هزینهٔ طبیعی واریانس‌اند،
          نه نشتی پنهان در یک گوشهٔ بازار.
        </Callout>
      </Section>
    </div>
  );
}

function Metric({ value, label, detail }: { value: string; label: string; detail: string }) {
  return (
    <div className="rounded-lg border border-[var(--line)] bg-[var(--bg-elev)] px-4 py-4">
      <p className="mono text-[1.55rem] font-semibold tracking-tight text-[var(--ink)]">{value}</p>
      <p className="mt-1 text-[13px] font-medium text-[var(--ink)]">{label}</p>
      <p className="mt-1 text-[12px] text-[var(--ink-faint)]">{detail}</p>
    </div>
  );
}
