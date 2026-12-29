"use client";

import { useLang, useT } from "@/components/LangProvider";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import Link from "@/components/LocaleLink";
import { SITE } from "@/lib/config";
import { localePath } from "@/lib/i18n";

export default function Navbar() {
  const t = useT();
  const lain = useLang() === "en" ? "id" : "en";
  const halaman = usePathname().replace(/^\/en(?=\/|$)/, "") || "/";
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight">
          <svg viewBox="0 0 64 64" width="28" height="28" aria-hidden>
            <path d="M4 30 32 2l28 28Z" fill="#cb1f25" />
            <path d="M4 34l28 28 28-28Z" fill="#223f7a" />
          </svg>
          {SITE.name}
        </Link>
        <nav aria-label={t("Navigasi utama", "Main navigation")} className="flex items-center gap-1 text-sm font-bold">
          <Link href="/#aksantara" className="hidden rounded-lg px-3 py-2.5 hover:underline sm:block">Aksantara</Link>
          <Link href="/#pembatik" className="hidden rounded-lg px-3 py-2.5 hover:underline sm:block">Pembatik</Link>
          <Link href="/#rintisan" className="hidden rounded-lg px-3 py-2.5 hover:underline md:block">{t("Rintisan", "Pilots")}</Link>
          <Link href="/riset" className="rounded-lg px-3 py-2.5 hover:underline">{t("Riset", "Research")}</Link>
          <Link href="/#status" className="hidden rounded-lg px-3 py-2.5 hover:underline lg:block">{t("Sampai mana", "Progress")}</Link>
          <Link href="/#kolaborasi" className="hidden rounded-lg px-3 py-2.5 hover:underline lg:block">{t("Kolaborasi", "Collaborate")}</Link>
          <NextLink
            href={localePath(lain, halaman)}
            hrefLang={lain}
            lang={lain}
            aria-label={lain === "en" ? "Switch to English" : "Ganti ke Bahasa Indonesia"}
            className="ml-2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border-2 border-ink text-xs font-extrabold hover:bg-ink hover:text-white"
          >
            {lain.toUpperCase()}
          </NextLink>
        </nav>
      </div>
    </header>
  );
}
