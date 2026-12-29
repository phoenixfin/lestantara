import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/riset"].flatMap((p) => {
    const languages = { id: `${SITE.url}${p}/`, en: `${SITE.url}/en${p}/` };
    return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
  });
}

export const dynamic = "force-static";
