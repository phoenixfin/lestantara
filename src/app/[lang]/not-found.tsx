"use client";

import { useT } from "@/components/LangProvider";
import Link from "@/components/LocaleLink";

export default function TidakDitemukan() {
  const t = useT();
  return (
    <section className="container-page py-24">
      <h1 className="h2">{t("Halaman tidak ditemukan", "Page not found")}</h1>
      <p className="mt-4"><Link href="/" className="tautan">{t("Kembali ke beranda", "Back to the home page")}</Link></p>
    </section>
  );
}
