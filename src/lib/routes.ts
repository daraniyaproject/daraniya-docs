import type { RouteId } from "./types";
import { isVolumeId } from "./volumes";

export const ROUTES: RouteId[] = ["home", "dashboard", "vol-1", "vol-2", "vol-3", "vol-4"];

export function parseHash(hash = window.location.hash): RouteId {
  const raw = hash.replace(/^#/, "").trim();
  if (raw === "dashboard" || raw === "home" || isVolumeId(raw)) return raw;
  return "home";
}

export function hrefFor(route: RouteId): string {
  return `#${route}`;
}
