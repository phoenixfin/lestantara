import type { Lang } from "@/lib/i18n";

/** Lestantara = lestari + nusantara. */
export const SITE = {
  name: "Lestantara",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000"
  ).replace(/\/$/, ""),
} as const;

/** Awalan alamat bila situs tidak berada di akar domain, mis. "/lestantara". Tautan `next/link` sudah menambahkannya sendiri. */
export const aset = (p: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + p;

export const siteText = (lang: Lang) =>
  lang === "en"
    ? {
        tagline: "Indonesian cultural heritage, with AI",
        description: "Lestantara brings together projects on Indonesian heritage: regional scripts, batik, regional languages, woven cloth and wayang.",
      }
    : {
        tagline: "Warisan budaya Nusantara, dengan AI",
        description: "Lestantara menaungi proyek tentang warisan Indonesia: aksara daerah, batik, bahasa daerah, tenun, dan wayang.",
      };

export const AKSANTARA = "https://aksantara.ai.id";
/** Kosong selama Pembatik belum tayang. */
export const PEMBATIK = (process.env.NEXT_PUBLIC_PEMBATIK_URL ?? "").replace(/\/$/, "");

/** Proyek rintisan: situsnya bisa dicoba, modelnya belum dilatih. */
export const BAHANUSA = "https://bahanusa.vercel.app";
export const SONGKETIK = "https://songketik.vercel.app";
export const BAYANGKIT = "https://bayangkit.vercel.app";

export const DATASET = "https://data.mendeley.com/datasets/vfj32bpjsf/3";
export const KAIN_SUMBER =
  "https://commons.wikimedia.org/wiki/File:Collectie_NMvWereldculturen,_RV-847-100,_Batikpatroon,_%27Alas-alasan%27,_voor_1891.jpg";

export const KONTAK = {
  tim: "Tim Peneliti Fakultas Informatika, Telkom University",
  timEn: "research team of the School of Computing, Telkom University",
  email: "adityaihsan@telkomuniversity.ac.id",
} as const;
