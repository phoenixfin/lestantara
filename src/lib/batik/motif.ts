import { Canting, daun, oval, spiral, type Titik } from "./canting";
import { campur, terang, type Palet } from "./palet";

const TAU = Math.PI * 2;
export type Lukis = (c: Canting, p: Palet, n: number) => void;

/** Warna yang kontras dengan `latar` untuk garis dan titik di atasnya. */
const di = (p: Palet, latar: string) => (terang(latar) > 0.45 ? p.garis : p.malam);
const pilih = <T,>(c: Canting, a: T[]) => a[Math.floor(c.rnd() * a.length)];

/** Bunga berlapis: dipakai ceplok, buketan, tumpal. */
export function bunga(c: Canting, p: Palet, x: number, y: number, R: number, k: number, a0: number, warna: string, inti: string, z = 0) {
  for (let i = 0; i < k; i++) {
    const a = a0 + (i / k) * TAU;
    const lebar = Math.min(R * 0.36, (R * Math.PI) / k * 0.72);
    c.ruas(daun(x, y, a, R, lebar), { isi: warna, garis: p.malam, tebal: 2, z });
    const q = di(p, warna);
    c.tarik([[x + Math.cos(a) * R * 0.38, y + Math.sin(a) * R * 0.38], [x + Math.cos(a) * R * 0.6, y + Math.sin(a) * R * 0.6], [x + Math.cos(a) * R * 0.78, y + Math.sin(a) * R * 0.78]], { garis: q, tebal: 1.3, z });
  }
  c.bulat(x, y, R * 0.25, { isi: inti, garis: p.malam, tebal: 1.8, z });
  c.cecek([[x, y]], Math.max(1.2, R * 0.07), di(p, inti), z);
}

const kawung: Lukis = (c, p, n) => {
  const s = c.W / n;
  const gaya = pilih(c, ["cecek", "inti", "galar"]);
  const sela = pilih(c, ["silang", "ketupat"]);
  const dots: Titik[] = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const x = (i + 0.5) * s, y = (j + 0.5) * s;
      for (let k = 0; k < 4; k++) {
        const a = Math.PI / 4 + (k * Math.PI) / 2;
        const px = x + Math.cos(a) * s * 0.3535, py = y + Math.sin(a) * s * 0.3535;
        c.lengkung(oval(px, py, s * 0.325, s * 0.172, a, 14), { isi: p.isi, garis: p.malam, tebal: s * 0.024 });
        const g = di(p, p.isi);
        const at = (d: number): Titik => [px + Math.cos(a) * d * s, py + Math.sin(a) * d * s];
        if (gaya === "cecek") {
          c.lengkung(oval(px, py, s * 0.235, s * 0.1, a, 12), { garis: g, tebal: s * 0.011 });
          c.cecek([at(-0.09), at(0.09)], s * 0.02, p.malam);
        } else if (gaya === "inti") {
          c.lengkung(oval(px, py, s * 0.2, s * 0.085, a, 12), { isi: p.isi2, garis: p.malam, tebal: s * 0.012 });
          c.tarik([at(-0.1), at(0), at(0.1)], { garis: p.malam, tebal: s * 0.014 });
        } else {
          for (const o of [-0.055, 0, 0.055]) {
            const ox = -Math.sin(a) * o * s, oy = Math.cos(a) * o * s, l = o ? 0.13 : 0.2;
            const A = at(-l), B = at(l);
            c.tarik([[A[0] + ox, A[1] + oy], [px + ox * 1.25, py + oy * 1.25], [B[0] + ox, B[1] + oy]], { garis: p.malam, tebal: s * 0.012 });
          }
        }
      }
      for (const [gx, gy] of [[x, y - s / 2], [x - s / 2, y]] as Titik[]) {
        const w = p.aksen;
        if (sela === "ketupat") {
          const r = s * 0.075;
          c.poligon([[gx - r, gy], [gx, gy - r], [gx + r, gy], [gx, gy + r]], { isi: w, garis: p.malam, tebal: s * 0.012 });
        } else {
          const r = s * 0.075;
          c.tarik([[gx - r, gy], [gx, gy], [gx + r, gy]], { garis: w, tebal: s * 0.026 });
          c.tarik([[gx, gy - r], [gx, gy], [gx, gy + r]], { garis: w, tebal: s * 0.026 });
        }
        for (let k = 0; k < 4; k++) {
          const a = (k * TAU) / 4;
          dots.push([gx + Math.cos(a) * s * 0.145, gy + Math.sin(a) * s * 0.145]);
        }
      }
    }
  c.cecek(dots, s * 0.014, di(p, p.dasar));
};

/**
 * Kisi miring 45° yang tetap cocok dengan tile persegi: periode sepanjang pita u = S/(√2·i), antar pita v = S/(√2·j).
 */
function miring(c: Canting, i: number, j: number, gambar: (T: (u: number, v: number) => Titik, pu: number, pv: number, b: number, a: number) => void) {
  const r = Math.SQRT1_2;
  const pu = c.W * r / i, pv = c.W * r / j;
  const m = 2 * Math.max(i, j) + 2;
  for (let a = -m; a <= m; a++)
    for (let b = -m; b <= m; b++) {
      const U = (a + 0.5) * pu, V = (b + 0.5) * pv;
      const x = (U + V) * r, y = (V - U) * r;
      if (x < -1e-6 || x >= c.W - 1e-6 || y < -1e-6 || y >= c.H - 1e-6) continue;
      gambar((u, v) => [x + (u + v) * r, y + (v - u) * r], pu, pv, ((b % j) + j) % j, a);
    }
}

/**
 * Parang rusak, mengikuti kain arsip RV-847-77 dan 78: bilah pucat berpasangan (satu melebar di atas,
 * satu melebar di bawah), "mata" bulat di ujungnya, belati gelap di sela pasangan, dan lajur mlinjon.
 */
const parang: Lukis = (c, p, n) => {
  const j = Math.max(1, n - 1);
  const i = j * pilih(c, [2, 3, 3]);
  const gelap = terang(p.dasar) < 0.45 ? p.dasar : p.isi2;
  const condong = pilih(c, [1.05, 1.25]);
  const bilah = p.malam;
  miring(c, i, j, (T, pu, pv) => {
    const h = pv * 0.4, e = pu / 2 + 0.6;
    if (gelap !== p.dasar) c.poligon([T(-e, -pv / 2 - 0.6), T(e, -pv / 2 - 0.6), T(e, pv / 2 + 0.6), T(-e, pv / 2 + 0.6)], { isi: gelap, garis: gelap, tebal: 0.6, z: -2 });
    // s: -1 (atas) sampai 1 (bawah) sepanjang bilah; q: geseran ke samping dalam satuan pu.
    const B = (s: number, q: number): Titik => T(-condong * s * h + pu * (q + 0.1 * Math.sin(s * Math.PI)), s * h);
    const M = 8;
    const belah = (s: number) => -0.13 * s;
    const luar = (s: number) => -0.4 + 0.08 * s + 0.05 * Math.cos(s * Math.PI);
    for (const m of [1, -1]) {
      const kiri: Titik[] = [], kanan: Titik[] = [], urat: Titik[] = [];
      for (let k = 0; k <= M; k++) {
        const s = -0.94 + (1.88 * k) / M;
        kiri.push(B(m * s, m * luar(s)));
        kanan.push(B(m * s, m * (belah(s) - 0.025)));
        if (k > 0 && k < M) urat.push(B(m * s, m * (luar(s) * 0.55 + belah(s) * 0.45)));
      }
      const kepala = B(-m * 1.06, m * (-0.12));
      c.lengkung([...kiri, ...kanan.reverse(), kepala], { isi: bilah });
      c.tarik(urat, { garis: p.isi, tebal: pu * 0.022 });
      // Mata di ujung bilah yang menyempit.
      const [x, y] = B(m * 0.9, m * -0.45);
      c.bulat(x, y, pu * 0.155, { isi: bilah, garis: gelap, tebal: pu * 0.05, z: 0.5 });
      c.cecek([[x, y]], pu * 0.035, p.isi, 0.6);
    }
    // Belati di sela pasangan bilah.
    c.ruas([[B(-0.6, -0.5), B(-0.2, -0.56), B(0.6, -0.5)], [B(0.6, -0.5), B(0.2, -0.44), B(-0.6, -0.5)]], { isi: p.isi, z: -1 });
    // Mlinjon: lajur ketupat di antara pita.
    const r = pv * 0.055;
    c.poligon([T(-pu * 0.4, pv / 2), T(0, pv / 2 - r), T(pu * 0.4, pv / 2), T(0, pv / 2 + r)], { isi: p.isi, garis: p.aksen, tebal: pu * 0.025, z: 1 });
    c.cecek([T(0, pv / 2)], r * 0.22, bilah, 1);
  });
};

const lereng: Lukis = (c, p, n) => {
  const jenis = ["cecek", "lung", "zigzag", "ombak", "kembang", "ukel"];
  const geser = Math.floor(c.rnd() * 6);
  const warna = [p.dasar, p.isi, p.isi2];
  miring(c, n * 2, 6, (T, pu, pv, b) => {
    const w = warna[b % 3];
    const e = pu / 2 + 0.6, h = pv / 2;
    if (b % 3) c.poligon([T(-e, -h), T(e, -h), T(e, h), T(-e, h)], { isi: w, garis: w, tebal: 0.6, z: -1 });
    c.tarik([T(-e, h), T(0, h), T(e, h)], { garis: p.malam, tebal: 3, z: 2 });
    const g = di(p, w);
    const lem = w === p.dasar ? p.isi : p.dasar;
    const u = Math.min(pu / 4, 16);
    switch (jenis[(b + geser) % 6]) {
      case "cecek":
        c.cecek([-1.5, -0.5, 0.5, 1.5].flatMap((k) => [T((k * pu) / 4, -h * 0.45), T((k * pu) / 4 + pu / 8, 0), T((k * pu) / 4, h * 0.45)]), 2, g);
        break;
      case "zigzag":
        for (const o of [-0.25, 0.25]) {
          const r = h * 0.62;
          c.poligon([T(o * pu - pu / 4, 0), T(o * pu, -r), T(o * pu + pu / 4, 0), T(o * pu, r)], { garis: g, tebal: 1.8 });
          c.poligon([T(o * pu - pu / 9, 0), T(o * pu, -r * 0.42), T(o * pu + pu / 9, 0), T(o * pu, r * 0.42)], { isi: lem, garis: g, tebal: 1.2 });
        }
        break;
      case "ombak":
        for (const s of [-0.35, 0, 0.35])
          c.tarik(Array.from({ length: 9 }, (_, k) => T((k / 8 - 0.5) * pu, h * (s + 0.24 * Math.sin((k / 8) * TAU)))), { garis: g, tebal: 1.8 });
        break;
      case "lung": {
        c.tarik(Array.from({ length: 9 }, (_, k) => T((k / 8 - 0.5) * pu, h * 0.3 * Math.sin((k / 8) * TAU))), { garis: g, tebal: 1.8 });
        const A = T(-pu * 0.25, h * 0.28), B = T(pu * 0.25, -h * 0.28);
        c.ruas(daun(A[0], A[1], -0.2, u * 1.25, u * 0.4), { isi: lem, garis: g, tebal: 1.4 });
        c.ruas(daun(B[0], B[1], -Math.PI / 2 + 1.75, u * 1.25, u * 0.4), { isi: lem, garis: g, tebal: 1.4 });
        break;
      }
      case "kembang": {
        const [x, y] = T(0, 0);
        bunga(c, p, x, y, h * 0.72, 6, 0.3, lem, p.aksen);
        c.cecek([T(-pu / 2, 0), T(-pu / 2, h * 0.5), T(-pu / 2, -h * 0.5)], 2.2, g);
        break;
      }
      default:
        for (const s of [-1, 1]) {
          const [x, y] = T((s * pu) / 4, 0);
          c.tarik(spiral(x, y, h * 0.6, s * 0.8, 1.6, s), { garis: g, tebal: 1.8 });
        }
    }
  });
};

const ceplok: Lukis = (c, p, n) => {
  const s = c.W / n;
  const k = pilih(c, [8, 8, 6, 12]);
  const bingkai = pilih(c, ["ketupat", "bulat", "segi"]);
  const w = pilih(c, [[p.isi, p.isi2], [p.isi2, p.isi]]);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const x = (i + 0.5) * s, y = (j + 0.5) * s;
      if (bingkai === "ketupat") {
        for (const [r, t, isi] of [[0.485, 0.02, w[1]], [0.43, 0.01, p.dasar]] as [number, number, string][])
          c.poligon([[x - r * s, y], [x, y - r * s], [x + r * s, y], [x, y + r * s]], { isi, garis: p.malam, tebal: t * s });
      } else if (bingkai === "bulat") {
        c.bulat(x, y, s * 0.46, { isi: w[1], garis: p.malam, tebal: s * 0.02 });
        c.bulat(x, y, s * 0.39, { isi: p.dasar, garis: p.malam, tebal: s * 0.012 });
        c.cecek(Array.from({ length: 24 }, (_, q) => [x + Math.cos((q / 24) * TAU) * s * 0.425, y + Math.sin((q / 24) * TAU) * s * 0.425] as Titik), s * 0.009, p.malam);
      } else {
        for (const [r, t, isi] of [[0.46, 0.02, w[1]], [0.4, 0.012, p.dasar]] as [number, number, string][])
          c.poligon([[x - r * s, y - r * s], [x + r * s, y - r * s], [x + r * s, y + r * s], [x - r * s, y + r * s]], { isi, garis: p.malam, tebal: t * s });
      }
      const R = s * (bingkai === "ketupat" ? 0.27 : 0.33);
      bunga(c, p, x, y, R, k, k === 6 ? Math.PI / 6 : 0, w[0], p.aksen);
      const luar = di(p, p.dasar);
      if (bingkai === "segi")
        for (let q = 0; q < 4; q++) {
          const a = Math.PI / 4 + (q * TAU) / 4;
          c.ruas(daun(x + Math.cos(a) * s * 0.52, y + Math.sin(a) * s * 0.52, a + Math.PI, s * 0.17, s * 0.05), { isi: p.aksen, garis: p.malam, tebal: s * 0.01 });
        }
      else c.cecek(Array.from({ length: k }, (_, q) => [x + Math.cos(((q + 0.5) / k) * TAU) * R * 0.98, y + Math.sin(((q + 0.5) / k) * TAU) * R * 0.98] as Titik), s * 0.011, luar);
      // Sela di pertemuan empat sel.
      const gx = i * s, gy = j * s;
      if (bingkai !== "segi") {
        const r2 = s * (bingkai === "ketupat" ? 0.26 : 0.19);
        for (let q = 0; q < 4; q++) c.ruas(daun(gx, gy, (q * TAU) / 4 + (bingkai === "ketupat" ? Math.PI / 4 : 0), r2, r2 * 0.32), { isi: p.isi, garis: p.malam, tebal: s * 0.014 });
        c.bulat(gx, gy, s * 0.035, { isi: p.aksen, garis: p.malam, tebal: s * 0.012 });
      }
    }
};

const truntum: Lukis = (c, p, n) => {
  const m = n + 1;
  const s = c.W / m;
  const k = pilih(c, [8, 8, 10]);
  const w = terang(p.dasar) > 0.5 ? p.isi : p.malam;
  const titik: Titik[] = [];
  for (let i = 0; i < m; i++)
    for (let j = 0; j < m * 2; j++) {
      const x = (i + (j % 2 ? 0.5 : 0)) * s, y = (j * s) / 2;
      const besar = j % 2 === 0;
      const R = s * (besar ? 0.29 : 0.2);
      for (let q = 0; q < k; q++) {
        const a = ((q + (besar ? 0 : 0.5)) / k) * TAU;
        const x0 = x + Math.cos(a) * R * 0.3, y0 = y + Math.sin(a) * R * 0.3;
        c.ruas(daun(x0, y0, a, R * 0.7, R * 0.13), { isi: besar ? w : p.aksen });
        c.cecek([[x + Math.cos(a) * R * 1.17, y + Math.sin(a) * R * 1.17]], s * 0.013, besar ? w : p.aksen);
      }
      c.bulat(x, y, R * 0.2, { isi: p.isi, garis: w, tebal: s * 0.012 });
      titik.push([x + s / 2, y], [x + s * 0.25, y + s * 0.25 - s * 0.03], [x + s * 0.25, y + s * 0.25 + s * 0.03]);
    }
  c.cecek(titik, s * 0.011, p.isi === w ? p.isi2 : p.isi);
};

/**
 * Mega mendung. Pada kain Cirebon, ukel dan tepi awan adalah satu garis: bermula di pusat gulungan,
 * membuka menjadi punggung awan, lalu turun ke ujung yang runcing. Tepi bawahnya berombak kecil.
 * Gradasi hanya mengisi sisi dalam garis, dari terang di tepi ke gelap di tengah.
 */
type Lingkup = { garis: Titik[]; mulai: number };

/** Kurva halus melewati semua titik (Catmull-Rom). */
const lewati = (p: Titik[], q = 2): Titik[] => {
  const o: Titik[] = [p[0]];
  for (let i = 0; i < p.length - 1; i++) {
    const [a, b, c, d] = [p[Math.max(0, i - 1)], p[i], p[i + 1], p[Math.min(p.length - 1, i + 2)]];
    for (let k = 1; k <= q; k++) {
      const t = k / q;
      const h = (u: number, v: number, w: number, z: number) => 0.5 * (2 * v + (w - u) * t + (2 * u - 5 * v + 4 * w - z) * t * t + (3 * v - u - 3 * w + z) * t * t * t);
      o.push([h(a[0], b[0], c[0], d[0]), h(a[1], b[1], c[1], d[1])]);
    }
  }
  return o;
};

/** Jari-jari gulungan tiap seperempat putaran, dihitung mundur dari puncak punggung awan. */
const GULUNG = [1, 0.8, 0.68, 0.52, 0.36, 0.24, 0.13];
/** Banyaknya titik garis yang masih termasuk gulungan. */
const GULUNGAN = 20;
/** Punggung awan dari puncak gulungan ke ujung runcing, menghadap kanan. `mulai` = titik saat garis menjadi tepi luar. */
const punggung = (x: number, y: number, R: number, m: number, ujung: Titik): Lingkup => {
  const garis: Titik[] = [];
  const langkah = 3, total = (GULUNG.length - 1) * langkah;
  for (let i = total; i >= 0; i--) {
    const k = Math.min(GULUNG.length - 2, Math.floor(i / langkah)), t = i / langkah - k;
    const r = (GULUNG[k] + (GULUNG[k + 1] - GULUNG[k]) * t) * R;
    const a = -Math.PI / 2 - (i / langkah) * (Math.PI / 2);
    garis.push([x + m * Math.cos(a) * r, y + Math.sin(a) * r]);
  }
  const dx = Math.abs(ujung[0] - x), dy = ujung[1] - (y - R);
  const T = (u: number, v: number): Titik => [x + m * dx * u, y - R + dy * v];
  garis.push(...lewati([T(0, 0), T(0.2, 0.06), T(0.42, 0.32), T(0.62, 0.53), T(0.8, 0.6), T(0.92, 0.76), T(1, 1)]).slice(1));
  return { garis, mulai: total - langkah };
};

/** `tepi` = garis luar yang tampak; `punggung` = garis utuh tiap gulungan beserta arahnya. */
type Awan = { badan: Titik[][]; tepi: Titik[][]; gulungan: { garis: Titik[]; m: number }[] };

/** Tepi bawah berombak: tiap ruas menggembung ke luar, kecuali ruas di ujung runcing yang melengkung ke dalam. */
const ombak = (p: Titik[], tebal: number, runcing: number[]): Titik[][] =>
  p.slice(1).map((b, i) => {
    const a = p[i];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const kuat = runcing.includes(i) ? -0.1 : tebal;
    const s = (t: number, g: number): Titik => [a[0] + dx * t + dy * g * kuat, a[1] + dy * t - dx * g * kuat];
    return [a, s(0.25, 0.75), s(0.6, 1), s(0.9, 0.55), b];
  });

/** Awan kembar: dua gulungan saling membelakangi, ujungnya ke kiri dan kanan. */
const awanKembar = (kecil: number): Awan => {
  const ka = punggung(0.8, -0.1, 1, 1, [3.7, 0.85]);
  const ki = punggung(-0.72 * kecil - 0.02, 0.98 - kecil * 0.92, 0.92 * kecil, -1, [-2.9, 1.1]);
  const alas = ombak([[3.7, 0.85], [2.5, 1.2], [1.65, 1.5], [0.2, 2.0], [-0.95, 1.6], [-1.8, 1.4], [-2.9, 1.1]], 0.2, [0, 5]);
  const tepi = [ka.garis.slice(ka.mulai), ...alas, ki.garis.slice(ki.mulai).reverse()];
  return { badan: tepi, tepi, gulungan: [{ garis: ka.garis, m: 1 }, { garis: ki.garis, m: -1 }] };
};
/** Gulungan depan yang menumpuk di bawah awan kembar. */
const AWAN_DEPAN: Awan = (() => {
  const g = punggung(0.15, 1.28, 0.72, -1, [-1.95, 2.4]);
  const alas = ombak([[1.65, 1.5], [0.95, 2.05], [0.1, 2.5], [-0.8, 2.5], [-1.95, 2.4]], 0.2, [3]);
  const tepi = [...alas, g.garis.slice(g.mulai).reverse()];
  return { badan: [...tepi, [g.garis[g.mulai], [1.1, 1.2], [1.65, 1.5]]], tepi, gulungan: [{ garis: g.garis, m: -1 }] };
})();
/** Awan bergulung satu. */
const AWAN_TUNGGAL: Awan = (() => {
  const g = punggung(-0.35, 0, 1, 1, [2.5, 0.8]);
  const alas = ombak([[2.5, 0.8], [1.35, 1.1], [0.35, 1.35], [-0.75, 1.05], [-1.15, 0]], 0.2, [0]);
  const tepi = [g.garis.slice(g.mulai), ...alas];
  return { badan: tepi, tepi, gulungan: [{ garis: g.garis, m: 1 }] };
})();
/** Serpihan awan tanpa gulungan, runcing di kedua ujung. */
const SERPIH: Awan = (() => {
  const tepi = [
    ...[lewati([[-2, 0.45], [-1.3, 0.1], [-0.8, -0.45], [0, -0.75], [0.7, -0.5], [1.2, -0.45], [2, -0.75]])],
    ...ombak([[2, -0.75], [1.15, 0.1], [0.3, 0.6], [-0.75, 0.55], [-2, 0.45]], 0.18, [0, 3]),
  ];
  return { badan: tepi, tepi, gulungan: [] };
})();

const megamendung: Lukis = (c, p, n) => {
  const kolom = Math.max(1, n - 1), baris = kolom * 2;
  const sx = c.W / kolom, sy = c.H / baris;
  const terangDasar = terang(p.dasar) > 0.45;
  const gradasi = [campur(p.malam, p.isi, 0.35), campur(p.malam, p.isi, 0.7), p.isi, p.isi2];
  const LEBAR = [0.2, 0.31, 0.43, 0.54];

  const lukis = (bentuk: Awan, x: number, y: number, R: number, m: number, putar: number, z: number) => {
    const co = Math.cos(putar) * R, si = Math.sin(putar) * R;
    const T = ([a, b]: Titik): Titik => [x + m * a * co - b * si, y + m * a * si + b * co];
    const badan = bentuk.badan.map((r) => r.map(T)), tepi = bentuk.tepi.map((r) => r.map(T));
    const lung = bentuk.gulungan.map((q) => ({ garis: q.garis.slice(0, GULUNGAN).map(T), sisi: q.m * m }));
    if (terangDasar) c.garisRuas(tepi, { garis: p.garis, tebal: R * 0.19, z });
    c.ruas(badan, { isi: p.garis, z });
    const klip = c.klip(badan);
    for (let k = gradasi.length - 1; k >= 0; k--) {
      c.garisRuas(tepi, { garis: gradasi[k], tebal: R * LEBAR[k] * 2, z, klip });
      for (const { garis, sisi } of lung) {
        // Pita sebelah dalam garis; menyempit ke pusat gulungan.
        const dalam = garis.map(([u, v], i): Titik => {
          const a = garis[Math.max(0, i - 1)], b = garis[Math.min(garis.length - 1, i + 1)];
          const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
          const w = R * Math.min(LEBAR[k], 0.04 + i * 0.04) * sisi;
          return [u - (dy / l) * w, v + (dx / l) * w];
        });
        c.ruas([garis, dalam.reverse()], { isi: gradasi[k], z, klip });
      }
    }
    c.garisRuas(tepi, { garis: p.malam, tebal: R * 0.13, z });
    for (const { garis } of lung) c.tarik(garis, { garis: p.malam, tebal: R * 0.13, z });
  };

  type Letak = { x: number; y: number; R: number; m: number; a: number };
  const besar: Letak[] = [];
  for (let j = 0; j < baris; j++)
    for (let i = 0; i < kolom; i++)
      besar.push({
        x: (i + (j % 2 ? 0.75 : 0.25) + (c.rnd() - 0.5) * 0.1) * sx,
        y: (j + 0.42 + (c.rnd() - 0.5) * 0.16) * sy,
        R: sx * (0.1 + c.rnd() * 0.022), m: c.rnd() > 0.5 ? 1 : -1, a: (c.rnd() - 0.5) * 0.5,
      });
  // Tangkai lengkung menghubungkan awan dengan awan di baris bawahnya.
  besar.forEach((a, q) => {
    const arah = Math.floor(q / kolom) % 2 ? -1 : 1;
    const x1 = a.x + (arah * sx) / 2, y1 = a.y + sy;
    const garis: Titik[] = [[a.x + arah * a.R, a.y + a.R], [a.x + arah * sx * 0.3, a.y + sy * 0.3], [x1 - arah * sx * 0.06, y1 - sy * 0.45], [x1, y1]];
    const w = sx * 0.05;
    if (terangDasar) c.tarik(garis, { garis: p.garis, tebal: w * 1.25, z: -2 });
    c.tarik(garis, { garis: p.malam, tebal: w, z: -2 });
    c.tarik(garis, { garis: gradasi[1], tebal: w * 0.72, z: -2 });
    c.tarik(garis, { garis: p.isi, tebal: w * 0.55, z: -2 });
    c.tarik(garis, { garis: p.garis, tebal: w * 0.3, z: -2 });
  });
  besar.forEach((a, q) => {
    lukis(awanKembar(0.78 + c.rnd() * 0.22), a.x, a.y - a.R * 0.6, a.R, a.m, a.a, q);
    if (c.rnd() > 0.3) lukis(AWAN_DEPAN, a.x, a.y - a.R * 0.6, a.R, a.m, a.a, q);
  });
  // Awan kecil dan serpihan mengisi sela.
  for (let j = 0; j < baris; j++)
    for (let i = 0; i < kolom; i++) {
      const x = (i + (j % 2 ? 0.25 : 0.75)) * sx, y = (j + 0.24) * sy;
      const m = c.rnd() > 0.5 ? 1 : -1;
      // Lewati bila akan tertutup ujung awan besar di sekitarnya.
      const jauh = (d: number, w: number) => Math.abs(d - w * Math.round(d / w));
      if (besar.some((a) => jauh(x - a.x, c.W) < a.R * 3.4 + sx * 0.09 && jauh(y - a.y - a.R * 0.3, c.H) < a.R * 0.9 + sx * 0.03)) continue;
      lukis(c.rnd() > 0.5 ? AWAN_TUNGGAL : SERPIH, x + (c.rnd() - 0.5) * 0.04 * sx, y, sx * 0.048, m, (c.rnd() - 0.5) * 0.7, -1);
    }
};

const gringsing: Lukis = (c, p, n) => {
  const m = n * 2 + 1;
  const w = c.W / m, r = w / 2, baris = m * 2;
  // Sisik gringsing seragam; paling banyak dua warna yang berselang per baris.
  const warna = pilih(c, [[p.isi], [p.isi], [p.isi, p.isi2]]);
  for (let j = 0; j < baris; j++)
    for (let i = 0; i < m; i++) {
      const x = (i + (j % 2 ? 0.5 : 0)) * w, y = j * r;
      const busur = (cx: number, cy: number, a: number, b: number, q: number) =>
        Array.from({ length: q + 1 }, (_, k) => {
          const t = a + ((b - a) * k) / q;
          return [cx + Math.cos(t) * r, cy + Math.sin(t) * r] as Titik;
        });
      const isi = warna[j % warna.length];
      c.ruas([busur(x, y, Math.PI, TAU, 9), busur(x + r, y + r, -Math.PI / 2, -Math.PI, 5), busur(x - r, y + r, 0, -Math.PI / 2, 5)], { isi, garis: p.malam, tebal: w * 0.05 });
      c.tarik(Array.from({ length: 7 }, (_, k) => {
        const t = Math.PI * 1.12 + (Math.PI * 0.76 * k) / 6;
        return [x + Math.cos(t) * r * 0.66, y + Math.sin(t) * r * 0.66] as Titik;
      }), { garis: di(p, isi), tebal: w * 0.025 });
      c.cecek([[x, y - r * 0.12]], w * 0.05, di(p, isi));
    }
};

const nitik: Lukis = (c, p, n) => {
  const sel = 24;
  const m = sel * Math.max(1, n - 1);
  const s = c.W / m;
  const k1 = pilih(c, [6, 8, 12]), k2 = pilih(c, [0.5, 1, 0]);
  const lapis: Record<string, Titik[]> = {};
  const gelap = terang(p.dasar) < 0.45;
  const w = [p.isi, p.dasar, gelap ? p.malam : p.isi2, p.aksen, p.dasar];
  for (let i = 0; i < m; i++)
    for (let j = 0; j < m; j++) {
      const x = Math.abs((i % sel) - sel / 2 + 0.5), y = Math.abs((j % sel) - sel / 2 + 0.5);
      const man = x + y, cek = Math.max(x, y);
      let v = Math.floor(((man + k2 * cek) % k1) / (k1 / 5));
      if (cek < 3) v = man < 2 ? 3 : 2;
      if (x < 1 || y < 1) v = cek > 4 && cek < 9 ? 2 : v;
      if (Math.abs(x - y) < 1 && cek > 3 && cek < 8) v = 0;
      if (cek > sel / 2 - 1) v = (i + j) % 2 ? 2 : 1;
      const warna = w[v];
      if (warna !== p.dasar) (lapis[warna] ??= []).push([i * s + s * 0.1, j * s + s * 0.1]);
    }
  for (const [warna, t] of Object.entries(lapis)) c.petak(t, s * 0.8, { isi: warna });
};

const tumpal: Lukis = (c, p, n) => {
  const m = n + 1;
  const s = c.W / m, H = c.H / 2;
  for (let b = 0; b < 2; b++) {
    const y0 = (b + 1) * H - H * 0.17;
    for (let i = 0; i < m; i++) {
      const x = (i + (b ? 0.5 : 0)) * s + s / 2;
      const t = H * 0.7;
      const lapis = [[1, p.isi], [0.78, p.dasar], [0.6, p.isi2]] as [number, string][];
      for (const [k, isi] of lapis) {
        const y = y0 - (1 - k) * t * 0.16;
        c.ruas([
          [[x - s * 0.47 * k, y], [x - s * 0.3 * k, y - t * k * 0.36], [x, y - t * k]],
          [[x, y - t * k], [x + s * 0.3 * k, y - t * k * 0.36], [x + s * 0.47 * k, y]],
          [[x + s * 0.47 * k, y], [x - s * 0.47 * k, y]],
        ], { isi, garis: p.malam, tebal: 2.2 });
      }
      c.tarik([[x, y0 - t * 0.12], [x, y0 - t * 0.35], [x, y0 - t * 0.6]], { garis: p.malam, tebal: 2 });
      for (let q = 0; q < 3; q++)
        for (const a of [-1, 1]) c.ruas(daun(x, y0 - t * (0.14 + q * 0.13), -Math.PI / 2 + a * 0.85, s * (0.2 - q * 0.045), s * 0.04), { isi: p.aksen, garis: p.malam, tebal: 1.2 });
      // Kembang kecil di antara pucuk.
      bunga(c, p, x + s / 2, y0 - H * 0.6, s * 0.13, 6, 0, p.isi, p.aksen);
    }
    const g = di(p, p.dasar);
    for (const y of [y0 + H * 0.035, y0 + H * 0.125]) c.tarik(Array.from({ length: 13 }, (_, k) => [(k / 12) * c.W, y] as Titik), { garis: g, tebal: 2.4 });
    c.cecek(Array.from({ length: m * 6 }, (_, k) => [((k + 0.5) * c.W) / (m * 6), y0 + H * 0.08] as Titik), 3, p.isi);
  }
};

/** Buketan: rangkaian bunga dengan daun dan tangkai terikat, berselang-seling di atas kain. */
const buketan: Lukis = (c, p, n) => {
  const m = Math.max(1, n - 1);
  const s = c.W / m;
  const hijau = p.isi2, muda = campur(p.isi2, p.malam, 0.35);
  const mekar = (x: number, y: number, R: number, w: string, inti: string, z: number) => {
    const k = pilih(c, [7, 8, 9]), a = c.rnd() * 2;
    bunga(c, p, x, y, R, k, a, w, inti, z);
    bunga(c, p, x, y, R * 0.6, k, a + Math.PI / k, campur(w, p.malam, 0.35), inti, z);
  };
  const helai = (x: number, y: number, a: number, L: number, w: string, z: number, lekuk: number) => {
    c.ruas(daun(x, y, a, L, L * 0.23, lekuk), { isi: w, garis: p.malam, tebal: s * 0.007, z });
    const t = (k: number): Titik => [x + Math.cos(a) * L * k, y + Math.sin(a) * L * k];
    c.tarik([t(0.12), t(0.45), t(0.82)], { garis: p.malam, tebal: s * 0.005, z });
  };
  for (let i = 0; i < m; i++)
    for (let j = 0; j < m * 2; j++) {
      const x = (i + (j % 2 ? 0.75 : 0.25)) * s, y = ((j + 0.5) * s) / 2;
      const R = s * 0.29;
      const arah = -Math.PI / 2 + (j % 2 ? -1 : 1) * (0.3 + c.rnd() * 0.25);
      const P = (d: number, a: number): Titik => [x + Math.cos(arah + a) * d * R, y + Math.sin(arah + a) * d * R];
      const [w1, w2] = (i + j) % 2 ? [p.aksen, p.isi] : [p.isi, p.aksen];
      // Tangkai: terikat di bawah bunga, lalu mekar ke atas.
      const ikat = P(0.55, Math.PI);
      for (const [d, a] of [[0.7, -0.95], [0.7, 0.95], [1.05, -0.35], [1.05, 0.4]])
        c.tarik([P(1.05, Math.PI + a * 0.35), ikat, P(d * 0.5, a * 0.8), P(d, a)], { garis: hijau, tebal: s * 0.011, z: -1 });
      for (const q of [-1, 1]) {
        const [u, v] = P(0.86, Math.PI + q * 0.75);
        c.tarik([ikat, P(0.7, Math.PI + q * 0.35), ...spiral(u, v, R * 0.17, arah + (q > 0 ? 0.4 : -0.4) + Math.PI / 2 * q, 1.2, -q, 14)], { garis: hijau, tebal: s * 0.008, z: -1 });
      }
      [-1.75, -1.3, -0.62, 0.05, 0.68, 1.35, 1.8].forEach((a, q) => {
        const [u, v] = P(0.42, a);
        helai(u, v, arah + a * 1.08, R * (q % 2 ? 0.72 : 0.6), q % 2 ? hijau : muda, -0.5, q < 3 ? -0.35 : 0.35);
      });
      // Kuncup di pucuk.
      for (const a of [-0.35, 0.4]) {
        const [u, v] = P(0.98, a);
        c.ruas(daun(u, v, arah + a, R * 0.26, R * 0.09), { isi: w2, garis: p.malam, tebal: s * 0.007 });
      }
      mekar(...P(0.66, -1.05), R * 0.33, w2, w1, 0.5);
      mekar(...P(0.66, 1.05), R * 0.33, w2, w1, 0.5);
      mekar(...P(0.18, 0), R * 0.5, w1, w2, 1);
      c.cecek([ikat], s * 0.014, w1, 1);
      // Kembang tabur di sela rangkaian.
      const gx = x + s / 2;
      bunga(c, p, gx, y, s * 0.035, 5, c.rnd() * 2, w2, w1);
      c.cecek([[gx - s * 0.06, y], [gx + s * 0.06, y], [gx, y - s * 0.06], [gx, y + s * 0.06]], s * 0.006, hijau);
    }
};

/** Voronoi pada torus: petak-petak seperti pulau, masing-masing berisi motif lain. */
const sekarjagad: Lukis = (c, p, n) => {
  const jml = n * n + 3;
  const pts: Titik[] = [];
  const jarak = (a: Titik, b: Titik) => {
    const dx = Math.abs(a[0] - b[0]), dy = Math.abs(a[1] - b[1]);
    return Math.hypot(Math.min(dx, c.W - dx), Math.min(dy, c.H - dy));
  };
  let min = Math.sqrt((c.W * c.H) / jml) * 0.85;
  while (pts.length < jml) {
    const q: Titik = [c.rnd() * c.W, c.rnd() * c.H];
    if (pts.every((r) => jarak(r, q) > min)) pts.push(q);
    else min *= 0.995;
  }
  const fase = Array.from({ length: 4 }, () => c.rnd() * TAU);
  const g = 34 / n;
  const lekuk = ([x, y]: Titik): Titik => {
    const u = (x / c.W) * TAU, v = (y / c.H) * TAU, f = n + 1;
    return [
      x + g * (Math.sin(f * v + fase[0]) + 0.55 * Math.sin(2 * f * v + (f - 1) * u + fase[1])),
      y + g * (Math.sin(f * u + fase[2]) + 0.55 * Math.sin(2 * f * u - (f - 1) * v + fase[3])),
    ];
  };
  const isian: [Lukis, number, number][] = [[kawung, 2, 0.34], [parang, 2, 0.32], [truntum, 2, 0.32], [gringsing, 2, 0.28], [ceplok, 2, 0.34], [lereng, 2, 0.45], [nitik, 2, 0.34]];
  const warna = [p.dasar, p.isi, p.isi2, p.aksen];
  const jenis: string[] = [];
  pts.forEach((o, i) => {
    let poly: Titik[] = [[o[0] - c.W, o[1] - c.H], [o[0] + c.W, o[1] - c.H], [o[0] + c.W, o[1] + c.H], [o[0] - c.W, o[1] + c.H]];
    for (const q of pts)
      for (const ex of [-1, 0, 1])
        for (const ey of [-1, 0, 1]) {
          const r: Titik = [q[0] + ex * c.W, q[1] + ey * c.H];
          const nx = r[0] - o[0], ny = r[1] - o[1], L = Math.hypot(nx, ny);
          if (L < 1e-6) continue;
          const batas = (r[0] + o[0]) / 2 * nx + (r[1] + o[1]) / 2 * ny - 3.5 * L;
          const s = (a: Titik) => a[0] * nx + a[1] * ny - batas;
          const baru: Titik[] = [];
          poly.forEach((a, k) => {
            const b = poly[(k + 1) % poly.length], sa = s(a), sb = s(b);
            if (sa <= 0) baru.push(a);
            if ((sa < 0 && sb > 0) || (sa > 0 && sb < 0)) baru.push([a[0] + ((b[0] - a[0]) * sa) / (sa - sb), a[1] + ((b[1] - a[1]) * sa) / (sa - sb)]);
          });
          poly = baru;
        }
    // Lekuk pantai: semua petak dibengkokkan oleh medan yang sama, sehingga tepi yang berhadapan tetap sejajar.
    const halus: Titik[] = poly.flatMap((a, k) => {
      const b = poly[(k + 1) % poly.length];
      const m = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 13));
      return Array.from({ length: m }, (_, q) => {
        const t = (q + 0.5) / m;
        return lekuk([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      });
    });
    // Delapan isian dipakai bergantian supaya berkas SVG tetap ringan.
    const q = i % 8;
    if (!jenis[q]) {
      const [fn, k, sk] = isian[(q + c.seed) % isian.length];
      const latar = warna[q % warna.length];
      const sisa = [p.isi, p.isi2, p.aksen, p.dasar].filter((w) => w !== latar);
      const mini: Palet = { ...p, dasar: latar, isi: sisa[0], isi2: sisa[1], aksen: sisa[2], malam: terang(latar) > 0.7 ? p.garis : p.malam };
      const kecil = new Canting(240, 240, c.seed + q * 7 + 1, 0, 0.9);
      fn(kecil, mini, k);
      jenis[q] = c.isian(`sj${q}`, kecil.inner(latar), 240, 240, sk, fn === parang || fn === lereng ? 0 : c.rnd() * 90);
    }
    const isi = jenis[q];
    c.lengkung(halus, { isi, garis: p.malam, tebal: 6 });
    c.lengkung(halus, { garis: p.garis, tebal: 1.6 });
  });
};

export const LUKIS = { kawung, parang, lereng, ceplok, nitik, truntum, gringsing, megamendung, sekarjagad, buketan, tumpal } satisfies Record<string, Lukis>;
export type MotifId = keyof typeof LUKIS;
