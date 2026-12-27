import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { id: `${SITE.url}/`, en: `${SITE.url}/en/` };
  return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
}

export const dynamic = "force-static";
