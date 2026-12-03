import { messages } from "./messages";

export type Locale = "es" | "en";

export function localeFromPath(pathname: string): Locale {
  return /^\/en(?:\/|$)/.test(pathname) ? "en" : "es";
}

export function localizedPath(href: string, locale: Locale): string {
  // Assets, form endpoints, external URLs and same-page anchors keep their URLs.
  if (!href.startsWith("/") || href.startsWith("//") || /^\/(?:api|brochures)(?:\/|$)/.test(href)) return href;
  const stripped = href.replace(/^\/en(?=\/|$|[?#])/, "");
  const path = stripped.startsWith("/") ? stripped : `/${stripped}`;
  return locale === "es" ? path : `/en${path === "/" ? "" : path}`;
}

export const galleryLabels: Record<string, { title: string; subtitle: string }> = {
  weddings: { title: "Weddings", subtitle: "Eternal Moments" },
  portraits: { title: "Portraits", subtitle: "Soul Stories" },
  moments: { title: "Moments", subtitle: "Life Captured" },
  couples: { title: "Couples", subtitle: "Love & Connection" },
};

export function translate(text: string, locale: Locale): string {
  return messages[text]?.[locale === "es" ? 0 : 1] ?? text;
}
