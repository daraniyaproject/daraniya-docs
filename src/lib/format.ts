export function fmtInt(n: number): string {
  return n.toLocaleString("en-US");
}

export function fmtNum(n: number, digits = 2): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function fmtPct(n: number, digits = 2): string {
  const sign = n > 0 ? "+" : "";
  return `${sign}${fmtNum(n, digits)}%`;
}

export function fmtR(n: number, digits = 1): string {
  const sign = n > 0 ? "+" : "";
  return `${sign}${fmtNum(n, digits)}R`;
}

export function fmtSigned(n: number, digits = 3): string {
  const sign = n > 0 ? "+" : "";
  return `${sign}${fmtNum(n, digits)}`;
}

export function fmtPf(n: number): string {
  return fmtNum(n, 3);
}

export function fmtWr(n: number): string {
  return `${fmtNum(n, 2)}%`;
}

export function fmtShare(n: number, digits = 1): string {
  return `${fmtNum(n, digits)}%`;
}
