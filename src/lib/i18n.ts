/**
 * Dua bahasa: Indonesia (default, tanpa awalan URL) dan Inggris (awalan /en).
 * `src/proxy.ts` menulis-ulang alamat tanpa awalan ke segmen [lang]=id secara internal.
 */
export const LANGS = ["id", "en"] as const;
export type Lang = (typeof LANGS)[number];

/** Nama cookie untuk pilihan bahasa yang dibuat pengunjung sendiri. */
export const LANG_COOKIE = "lang";

export const isLang = (v: unknown): v is Lang => v === "id" || v === "en";
export const toLang = (v: unknown): Lang => (v === "en" ? "en" : "id");

/** Pemilih teks: `const t = translator(lang); t("Halo", "Hello")`. */
export const translator = (lang: Lang) => <T,>(id: T, en: T): T => (lang === "en" ? en : id);

/** Alamat internal sesuai bahasa. Tautan luar, jangkar, dan berkas statis dibiarkan. */
export function localePath(lang: Lang, href: string): string {
  if (lang !== "en" || !href.startsWith("/") || href.startsWith("//")) return href;
  if (href === "/en" || href.startsWith("/en/") || /^\/[^?#]*\.[a-z0-9]+($|[?#])/i.test(href)) return href;
  if (href === "/") return "/en";
  return href.startsWith("/?") || href.startsWith("/#") ? `/en${href.slice(1)}` : `/en${href}`;
}

/** Buang awalan bahasa dari pathname. */
export const stripLang = (pathname: string): string => pathname.replace(/^\/(en|id)(?=\/|$)/, "") || "/";

/** `alternates` untuk metadata Next (canonical + hreflang). `path` tanpa awalan bahasa, mis. "/motif". */
export function alternates(lang: Lang, path: string) {
  const en = localePath("en", path);
  return { canonical: lang === "en" ? en : path, languages: { id: path, en, "x-default": path } };
}
