import { SITE } from "@/lib/config";

/** Dua bahasa: Indonesia di akar situs, Inggris di /en. */
export type Lang = "id" | "en";

/** Pemilih teks: `const t = translator(lang); t("Halo", "Hello")`. */
export const translator = (lang: Lang) => <T,>(id: T, en: T): T => (lang === "en" ? en : id);

/** Alamat sesuai bahasa: "/" → "/en", "/#status" → "/en#status". */
export function localePath(lang: Lang, href: string): string {
  if (lang !== "en" || !href.startsWith("/")) return href;
  return href === "/" || href.startsWith("/#") ? `/en${href.slice(1)}` : `/en${href}`;
}

/** Canonical dan hreflang; `path` tanpa garis miring di akhir, mis. "/riset". */
export function alternates(lang: Lang, path = "") {
  const id = `${SITE.url}${path}/`;
  const en = `${SITE.url}/en${path}/`;
  return { canonical: lang === "en" ? en : id, languages: { id, en, "x-default": id } };
}
