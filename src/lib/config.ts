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
        description: "Lestantara brings together two projects on Indonesian heritage: Aksantara for regional scripts and Pembatik for batik.",
      }
    : {
        tagline: "Warisan budaya Nusantara, dengan AI",
        description: "Lestantara menaungi dua proyek tentang warisan Indonesia: Aksantara untuk aksara daerah dan Pembatik untuk batik.",
      };

export const AKSANTARA = "https://aksantara.ai.id";
/** Kosong selama Pembatik belum tayang. */
export const PEMBATIK = (process.env.NEXT_PUBLIC_PEMBATIK_URL ?? "").replace(/\/$/, "");

export const DATASET = "https://data.mendeley.com/datasets/vfj32bpjsf/3";
export const KAIN_SUMBER =
  "https://commons.wikimedia.org/wiki/File:Collectie_NMvWereldculturen,_RV-847-100,_Batikpatroon,_%27Alas-alasan%27,_voor_1891.jpg";

export const KONTAK = {
  tim: "Tim Peneliti Fakultas Informatika, Telkom University",
  timEn: "research team of the School of Computing, Telkom University",
  email: "adityaihsan@telkomuniversity.ac.id",
} as const;
