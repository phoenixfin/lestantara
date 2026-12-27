import { Canting, spiral, type Titik } from "./canting";
import { LUKIS, type MotifId } from "./motif";
import { paletById, terang, type Palet } from "./palet";

export * from "./palet";
export type { MotifId } from "./motif";

export const MOTIF_IDS = Object.keys(LUKIS) as MotifId[];

export const ISEN = [
  { id: "kosong", nama: "Tanpa isen" },
  { id: "cecek", nama: "Cecek" },
  { id: "cecekpitu", nama: "Cecek pitu" },
  { id: "sawut", nama: "Sawut" },
  { id: "galaran", nama: "Galaran" },
  { id: "ukel", nama: "Ukel" },
] as const;
export type IsenId = (typeof ISEN)[number]["id"];

export type Resep = {
  motif: MotifId;
  palet: string;
  seed: number;
  /** Jumlah pengulangan motif per tile, 2–5. */
  rapat: number;
  isen: IsenId;
  /** 0–100: rapi (cap) → goyangan tangan (tulis). */
  tulis: number;
  /** 0–100: retakan malam. */
  remek: number;
  /** 60–160: persen tebal garis. */
  tebal: number;
};

export const RESEP_AWAL: Resep = { motif: "kawung", palet: "sogan", seed: 7, rapat: 3, isen: "cecek", tulis: 45, remek: 0, tebal: 100 };
export const UKURAN = 480;

function latarIsen(c: Canting, p: Palet, jenis: IsenId) {
  if (jenis === "kosong") return;
  const warna = terang(p.dasar) > 0.5 ? p.aksen : p.isi;
  const m = jenis === "ukel" ? 12 : jenis === "galaran" ? 40 : 24;
  const s = c.W / m;
  const z = -5;
  if (jenis === "galaran") {
    for (let j = 0; j < m; j++)
      c.tarik(Array.from({ length: 25 }, (_, k) => [(k / 24) * c.W, (j + 0.5) * s + Math.sin((k / 24) * Math.PI * 8) * 2] as Titik), { garis: warna, tebal: 1.1, z });
    return;
  }
  const titik: Titik[] = [];
  for (let i = 0; i < m; i++)
    for (let j = 0; j < m; j++) {
      const x = (i + (j % 2 ? 0.75 : 0.25)) * s, y = (j + 0.5) * s;
      if (jenis === "cecek") titik.push([x, y]);
      else if (jenis === "cecekpitu") {
        if (i % 2 === 0 && j % 2 === 0) {
          const g = (j % 4 ? 1 : 0) * s;
          titik.push([x + g, y], ...Array.from({ length: 6 }, (_, k) => [x + g + Math.cos((k * Math.PI) / 3) * s * 0.42, y + Math.sin((k * Math.PI) / 3) * s * 0.42] as Titik));
        }
      } else if (jenis === "sawut") {
        const a = (i + j) % 2 ? 0.6 : -0.6;
        c.tarik([[x - Math.cos(a) * s * 0.3, y - Math.sin(a) * s * 0.3], [x, y], [x + Math.cos(a) * s * 0.3, y + Math.sin(a) * s * 0.3]], { garis: warna, tebal: 1.4, z });
      } else c.tarik(spiral(x, y, s * 0.36, (i * 2 + j) * 1.3, 1.5, (i + j) % 2 ? 1 : -1, 12), { garis: warna, tebal: 1.4, z });
    }
  c.cecek(titik, 1.7, warna, z);
}

/** Remekan: retakan malam yang kemasukan warna celup. */
function remekan(c: Canting, p: Palet, kuat: number) {
  const n = Math.round(kuat * 34);
  for (let i = 0; i < n; i++) {
    let x = c.rnd() * c.W, y = c.rnd() * c.H, a = c.rnd() * Math.PI * 2;
    const t: Titik[] = [[x, y]];
    const m = 5 + Math.floor(c.rnd() * 12);
    for (let k = 0; k < m; k++) {
      a += (c.rnd() - 0.5) * 0.95;
      const l = 9 + c.rnd() * 20;
      x += Math.cos(a) * l;
      y += Math.sin(a) * l;
      t.push([x, y]);
    }
    c.tarik(t, { garis: p.garis, tebal: (0.5 + c.rnd() * 0.9) / c.t, alfa: 0.35 + Math.round(c.rnd() * 30) / 100, z: 90 });
  }
}

const batas = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Isi tile (tanpa elemen <svg>) untuk sebuah resep. */
export function isiTile(r: Resep): string {
  const p = paletById(r.palet);
  const c = new Canting(UKURAN, UKURAN, r.seed, batas(r.tulis, 0, 100) / 100, batas(r.tebal, 60, 160) / 100);
  latarIsen(c, p, r.isen);
  LUKIS[r.motif](c, p, batas(Math.round(r.rapat), 2, 5));
  if (r.remek > 0) remekan(c, p, batas(r.remek, 0, 100) / 100);
  return c.inner(p.dasar);
}

export function tileSvg(r: Resep): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${UKURAN}" height="${UKURAN}" viewBox="0 0 ${UKURAN} ${UKURAN}">${isiTile(r)}</svg>`;
}

export const tileUrl = (r: Resep) => `data:image/svg+xml,${encodeURIComponent(tileSvg(r))}`;

/** Resep ↔ query string, supaya pola bisa dibagikan lewat tautan. */
export function resepKeQuery(r: Resep): string {
  return new URLSearchParams(Object.entries(r).map(([k, v]) => [k, String(v)])).toString();
}

export function queryKeResep(q: URLSearchParams): Resep {
  const angka = (k: keyof Resep, a: number, b: number) => {
    const s = q.get(k);
    const v = s === null ? NaN : Number(s);
    return Number.isFinite(v) ? batas(Math.round(v), a, b) : (RESEP_AWAL[k] as number);
  };
  const motif = q.get("motif") as MotifId;
  const isen = q.get("isen") as IsenId;
  return {
    motif: MOTIF_IDS.includes(motif) ? motif : RESEP_AWAL.motif,
    palet: paletById(q.get("palet") ?? RESEP_AWAL.palet).id,
    isen: ISEN.some((i) => i.id === isen) ? isen : RESEP_AWAL.isen,
    seed: angka("seed", 1, 999999),
    rapat: angka("rapat", 2, 5),
    tulis: angka("tulis", 0, 100),
    remek: angka("remek", 0, 100),
    tebal: angka("tebal", 60, 160),
  };
}
