import { fmtInt, fmtNum, fmtPct } from "./format";

export function fmtUsd(n: number, digits = 2): string {
  const sign = n > 0 ? "+" : n < 0 ? "-" : "";
  return `${sign}$${fmtNum(Math.abs(n), digits)}`;
}

export function fmtUsdPlain(n: number, digits = 2): string {
  return `$${fmtNum(n, digits)}`;
}

export function fmtPf2(n: number): string {
  return fmtNum(n, 2);
}

export function fmtEdge(n: number): string {
  const sign = n > 0 ? "+" : "";
  return `${sign}${fmtNum(n, 3)}R`;
}

export function fmtMonthCount(positive: number, negative: number): string {
  return `${fmtInt(positive)} / ${fmtInt(negative)}`;
}

export { fmtInt, fmtNum, fmtPct };
