import { lang } from "next/root-params";
import { toLang, type Lang } from "@/lib/i18n";

/** Bahasa halaman saat ini (hanya untuk Server Component). */
export async function getLang(): Promise<Lang> {
  return toLang(await lang());
}
