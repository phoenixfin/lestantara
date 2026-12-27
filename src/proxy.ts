import { NextResponse, type NextRequest } from "next/server";
import { LANG_COOKIE } from "@/lib/i18n";

/** Perayap tidak dialihkan supaya kedua versi bahasa tetap terindeks di alamatnya masing-masing. */
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse/i;

/**
 * Pemilihan bahasa, sama dengan Aksantara:
 * - /en/...              versi Inggris
 * - alamat tanpa awalan  versi Indonesia, kecuali pengunjung memilih Inggris (cookie) atau datang
 *                        dari luar Indonesia (header negara dari Vercel) → dialihkan ke /en/...
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();

  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();

  if (pathname === "/id" || pathname.startsWith("/id/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url);
  }

  const pilihan = request.cookies.get(LANG_COOKIE)?.value;
  const negara = request.headers.get("x-vercel-ip-country");
  const inggris = pilihan ? pilihan === "en" : !BOT.test(request.headers.get("user-agent") ?? "") && !!negara && negara !== "ID";

  url.pathname = `${inggris ? "/en" : "/id"}${pathname === "/" ? "" : pathname}`;
  return inggris ? NextResponse.redirect(url) : NextResponse.rewrite(url);
}

export const config = {
  // Lewati aset Next, ubin pola (/tile/...), bobot model (/model/..., sebagian tanpa ekstensi), dan berkas berekstensi (gambar, sitemap.xml, robots.txt).
  matcher: ["/((?!_next|tile/|model/|.*\\..*).*)"],
};
