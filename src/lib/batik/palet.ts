/** Palet mengikuti nama dan urutan pewarnaan batik. Nilainya tafsiran layar, bukan hasil ukur kain. */
export type Palet = {
  id: string;
  nama: string;
  ket: string;
  /** Warna latar kain. */
  dasar: string;
  /** Warna mori yang tertutup malam (garis klowong dan cecek). */
  malam: string;
  /** Warna tergelap, untuk garis dan isen di atas bidang terang. */
  garis: string;
  isi: string;
  isi2: string;
  aksen: string;
};

export const PALET: Palet[] = [
  { id: "sogan", nama: "Sogan Surakarta", ket: "Cokelat keemasan di atas latar gelap", dasar: "#2e1a10", malam: "#f0dcb0", garis: "#2a160c", isi: "#b8742c", isi2: "#7a4319", aksen: "#e0b266" },
  { id: "yogya", nama: "Latar putih Yogyakarta", ket: "Mori putih, biru wedel, cokelat soga", dasar: "#f7f1e3", malam: "#fffaf0", garis: "#1b2136", isi: "#8c4c22", isi2: "#26365f", aksen: "#c98f4e" },
  { id: "wedel", nama: "Biru wedel", ket: "Celupan nila bertingkat", dasar: "#16264d", malam: "#f1efe4", garis: "#0e1833", isi: "#3f6aa8", isi2: "#24427c", aksen: "#a9c4e0" },
  { id: "lasem", nama: "Abang Lasem", ket: "Merah mengkudu di atas krem", dasar: "#f3e2c4", malam: "#fff6e3", garis: "#5a0e12", isi: "#b3202a", isi2: "#7d141c", aksen: "#d98a4a" },
  { id: "tiganegeri", nama: "Tiga negeri", ket: "Merah, biru, dan soga dalam satu kain", dasar: "#f2e4c8", malam: "#fffaf0", garis: "#33190f", isi: "#ad2430", isi2: "#223f7a", aksen: "#a8692b" },
  { id: "cirebon", nama: "Cirebon", ket: "Awan biru di latar merah", dasar: "#b01e28", malam: "#fdf6e6", garis: "#10204f", isi: "#2456a8", isi2: "#16357a", aksen: "#8fb8e4" },
  { id: "pekalongan", nama: "Pekalongan", ket: "Warna cerah pesisir", dasar: "#fbe6d6", malam: "#fffdf7", garis: "#174a4a", isi: "#e0567a", isi2: "#1f8a86", aksen: "#f0a83c" },
  { id: "madura", nama: "Madura", ket: "Merah, hijau, dan kuning di latar gelap", dasar: "#241013", malam: "#fbe9c0", garis: "#1a0a0c", isi: "#c42127", isi2: "#1f6b43", aksen: "#eeb32f" },
];

export const paletById = (id: string): Palet => PALET.find((p) => p.id === id) ?? PALET[0];

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));

/** Campuran linear dua warna hex; t = 0 → a, t = 1 → b. */
export function campur(a: string, b: string, t: number): string {
  const x = hex(a);
  const y = hex(b);
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
}

export const rgb = (c: string) => hex(c) as [number, number, number];

export const terang = (c: string) => {
  const [r, g, b] = hex(c);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
};
