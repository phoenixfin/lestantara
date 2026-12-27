"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLang } from "@/components/LangProvider";
import { localePath } from "@/lib/i18n";

/** `next/link` yang otomatis menambahkan awalan /en saat halaman sedang berbahasa Inggris. */
export default function LocaleLink({ href, ...props }: ComponentProps<typeof Link>) {
  const lang = useLang();
  return <Link href={typeof href === "string" ? localePath(lang, href) : href} {...props} />;
}
