export type Vol3ChartId = "windows" | "monthly" | "engines";

export type Vol3Segment =
  | { type: "markdown"; text: string }
  | { type: "chart"; id: Vol3ChartId };

const TABLE_BLOCK =
  /(?:^|\n)(\|[^\n]+\|\r?\n\|[-:| ]+\|(?:\r?\n\|[^\n]+\|)*)/g;

const CHART_ORDER: Vol3ChartId[] = ["windows", "monthly", "engines"];

export function splitVolume3Markdown(markdown: string): Vol3Segment[] {
  const segments: Vol3Segment[] = [];
  let lastIndex = 0;
  let tableIndex = 0;

  for (const match of markdown.matchAll(TABLE_BLOCK)) {
    const full = match[0];
    const table = match[1];
    const start = (match.index ?? 0) + (full.startsWith("\n") ? 1 : 0);
    const before = markdown.slice(lastIndex, start);
    if (before.trim()) {
      segments.push({ type: "markdown", text: before });
    }
    const chartId = CHART_ORDER[tableIndex];
    if (!chartId) {
      throw new Error(`Volume 3 has more than ${CHART_ORDER.length} markdown tables`);
    }
    segments.push({ type: "chart", id: chartId });
    tableIndex += 1;
    lastIndex = start + table.length;
  }

  const rest = markdown.slice(lastIndex);
  if (rest.trim()) {
    segments.push({ type: "markdown", text: rest });
  }

  if (tableIndex !== CHART_ORDER.length) {
    throw new Error(`Volume 3 expected ${CHART_ORDER.length} markdown tables, found ${tableIndex}`);
  }

  return segments;
}
