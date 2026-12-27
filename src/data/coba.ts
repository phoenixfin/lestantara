import type { MotifId } from "@/lib/batik";

/** Aksara yang bisa dicoba di beranda. Hurufnya sama dengan yang tampil di beranda Aksantara. */
export const AKSARA = [
  { id: "jawa", nama: "Jawa", namaEn: "Javanese", huruf: "ꦲ", bunyi: "ha", font: "--font-javanese" },
  { id: "sunda", nama: "Sunda", namaEn: "Sundanese", huruf: "ᮊ", bunyi: "ka", font: "--font-sundanese" },
  { id: "bali", nama: "Bali", namaEn: "Balinese", huruf: "ᬳ", bunyi: "ha", font: "--font-balinese" },
  { id: "lontara", nama: "Lontara", namaEn: "Lontara", huruf: "ᨀ", bunyi: "ka", font: "--font-buginese" },
  { id: "batak", nama: "Batak", namaEn: "Batak", huruf: "ᯀ", bunyi: "a", font: "--font-batak" },
] as const;

export const MOTIF: { id: MotifId; nama: string }[] = [
  { id: "kawung", nama: "Kawung" },
  { id: "parang", nama: "Parang" },
  { id: "megamendung", nama: "Mega mendung" },
  { id: "truntum", nama: "Truntum" },
  { id: "sekarjagad", nama: "Sekar jagad" },
];

export const WARNA = [
  { id: "yogya", nama: "Latar putih", namaEn: "White ground", warna: ["#f7f1e3", "#8c4c22", "#26365f"] },
  { id: "sogan", nama: "Sogan", namaEn: "Sogan brown", warna: ["#2e1a10", "#b8742c", "#e0b266"] },
  { id: "wedel", nama: "Biru wedel", namaEn: "Wedel blue", warna: ["#16264d", "#3f6aa8", "#a9c4e0"] },
  { id: "lasem", nama: "Abang Lasem", namaEn: "Lasem red", warna: ["#f3e2c4", "#b3202a", "#d98a4a"] },
] as const;
