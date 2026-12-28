import vol1Image from "../assets/vol1_architecture.jpg";
import vol2Image from "../assets/vol2_computational_mind.jpg";
import vol3Image from "../assets/vol3_audit_performance.jpg";
import vol4Image from "../assets/vol4_clustering_stage40.jpg";
import vol1Markdown from "../data/DARANIYA_4Engines_Simple_Guide.md?raw";
import vol2Markdown from "../data/DARANIYA_4Engines_Logic_Guide.md?raw";
import vol3Markdown from "../data/DARANIYA_4Engines_Performance_Report.md?raw";
import vol4Markdown from "../data/DARANIYA_Engine1_Clustering_Guide.md?raw";
import type { RouteId } from "./types";

export type VolumeId = Extract<RouteId, "vol-1" | "vol-2" | "vol-3" | "vol-4">;

export type Volume = {
  id: VolumeId;
  badge: string;
  navLabel: string;
  title: string;
  summary: string;
  date: string;
  image: string;
  imageAlt: string;
  markdown: string;
};

export const VOLUMES: Volume[] = [
  {
    id: "vol-1",
    badge: "جلد ۱",
    navLabel: "جلد ۱: داستان چهار موتور",
    title: "داستان و معماری چهار موتور",
    summary:
      "روایت سادهٔ چهار ذهن مستقل روی ۲۳ چارت زنده؛ هر موتور کی وارد صحنه می‌شود و چگونه از سرمایه نگهبانی می‌کند.",
    date: "۲ دی ۱۴۰۵ · ۲۳ دسامبر ۲۰۲۶",
    image: vol1Image,
    imageAlt: "اینفوگرافیک معماری چهارموتورهٔ ᗪᗩᖇᗩᑎᎥƳᗩ روی ۲۳ چارت زنده",
    markdown: vol1Markdown,
  },
  {
    id: "vol-2",
    badge: "جلد ۲",
    navLabel: "جلد ۲: منطق محاسباتی",
    title: "منطق محاسباتی چهار موتور",
    summary:
      "کالبدشکافی خط‌کش‌های مشترک ATR، میانگین‌ها و Z-Score، و منطق ورود و خروج هر یک از چهار موتور زنده.",
    date: "۳ دی ۱۴۰۵ · ۲۴ دسامبر ۲۰۲۶",
    image: vol2Image,
    imageAlt: "اینفوگرافیک ذهن محاسباتی چهارموتورهٔ ᗪᗩᖇᗩᑎᎥƳᗩ",
    markdown: vol2Markdown,
  },
  {
    id: "vol-3",
    badge: "جلد ۳",
    navLabel: "جلد ۳: کارنامه و بازدهی",
    title: "گزارش بازدهی و کارنامه",
    summary:
      "کارنامهٔ حسابرسی‌شدهٔ بازدهی، اعتبار آماری و چهرهٔ ضررها در چهار موتور، به زبانی ساده و شفاف.",
    date: "۷ دی ۱۴۰۵ · ۲۸ دسامبر ۲۰۲۶",
    image: vol3Image,
    imageAlt: "اینفوگرافیک کارنامه و بازدهی حسابرسی‌شدهٔ ᗪᗩᖇᗩᑎᎥƳᗩ",
    markdown: vol3Markdown,
  },
  {
    id: "vol-4",
    badge: "جلد ۴",
    navLabel: "جلد ۴: راهنمای خوشه‌بندی",
    title: "کالبدشکافی خوشه‌بندی موتور ۱",
    summary:
      "راهنمای سادهٔ خوشه‌بندی ۱٬۸۲۸ معاملهٔ پژوهش stage40.2 و پاسخ این پرسش که آیا خوشهٔ سمیِ قابل‌حذف وجود دارد.",
    date: "۴ دی ۱۴۰۵ · ۲۵ دسامبر ۲۰۲۶",
    image: vol4Image,
    imageAlt: "اینفوگرافیک خوشه‌بندی معاملات موتور ۱ در پژوهش stage40.2",
    markdown: vol4Markdown,
  },
];

export const VOLUME_BY_ID: Record<VolumeId, Volume> = {
  "vol-1": VOLUMES[0],
  "vol-2": VOLUMES[1],
  "vol-3": VOLUMES[2],
  "vol-4": VOLUMES[3],
};

export function isVolumeId(value: string): value is VolumeId {
  return value === "vol-1" || value === "vol-2" || value === "vol-3" || value === "vol-4";
}
