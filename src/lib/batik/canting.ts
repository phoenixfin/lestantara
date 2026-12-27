/**
 * "Canting": pena vektor yang menggambar di atas tile tanpa sambungan.
 *
 * - Semua titik digeser oleh derau yang periodik terhadap ukuran tile, sehingga garis tampak
 *   ditarik tangan tetapi tepi tile tetap bertemu.
 * - Bentuk yang melewati tepi otomatis digambar ulang di sisi seberang.
 */
export type Titik = [number, number];
export type Gaya = { isi?: string; garis?: string; tebal?: number; alfa?: number; z?: number; /** Hanya gambar bagian di dalam bentuk ini; lihat `klip()`. */ klip?: string };

export function acak(seed: number): () => number {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => String(Math.round(n * 10) / 10);
const TAU = Math.PI * 2;

export class Canting {
  readonly rnd: () => number;
  private out: { z: number; n: number; s: string }[] = [];
  private defs: string[] = [];
  private fase: number[];

  constructor(
    readonly W: number,
    readonly H: number,
    readonly seed: number,
    /** 0 = rapi seperti cap, 1 = goyangan tangan paling terasa. */
    readonly goyang: number,
    /** Pengali tebal garis. */
    readonly t: number,
  ) {
    this.rnd = acak(seed);
    const r = acak(seed + 991);
    this.fase = Array.from({ length: 8 }, () => r() * TAU);
  }

  private geser([x, y]: Titik): Titik {
    if (!this.goyang) return [x, y];
    const u = (x / this.W) * TAU;
    const v = (y / this.H) * TAU;
    const p = this.fase;
    const a = this.goyang * 1.7;
    return [
      x + a * (Math.sin(5 * u + 3 * v + p[0]) + 0.7 * Math.sin(-9 * u + 11 * v + p[1]) + 0.4 * Math.sin(23 * u + 17 * v + p[2])),
      y + a * (Math.sin(4 * v - 6 * u + p[3]) + 0.7 * Math.sin(10 * v + 8 * u + p[4]) + 0.4 * Math.sin(19 * v - 21 * u + p[5])),
    ];
  }

  private tulis(d: string, kotak: [number, number, number, number], g: Gaya, id?: string) {
    const tebal = (g.tebal ?? 0) * this.t;
    const pad = tebal / 2 + 1;
    const attr =
      `fill="${g.isi ?? "none"}"` +
      (g.garis ? ` stroke="${g.garis}" stroke-width="${f(tebal)}" stroke-linecap="round" stroke-linejoin="round"` : "") +
      (g.alfa !== undefined ? ` opacity="${g.alfa}"` : "");
    const klip = g.klip ? ` clip-path="url(#${g.klip})"` : "";
    let s = "";
    const [x0, y0, x1, y1] = kotak;
    for (let i = Math.floor((x0 - pad) / this.W); i <= Math.floor((x1 + pad) / this.W); i++)
      for (let j = Math.floor((y0 - pad) / this.H); j <= Math.floor((y1 + pad) / this.H); j++) {
        const tr = i || j ? ` transform="translate(${f(-i * this.W)} ${f(-j * this.H)})"` : "";
        s += `<path${id ? ` id="${id}${i}_${j}"` : ""} d="${d}" ${attr}${klip}${tr}/>`;
      }
    this.out.push({ z: g.z ?? 0, n: this.out.length, s });
  }

  private kotak(p: Titik[]): [number, number, number, number] {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const [x, y] of p) {
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
    return [x0, y0, x1, y1];
  }

  /** Kurva tertutup yang halus melewati titik tengah antar titik kendali. */
  lengkung(p: Titik[], g: Gaya) {
    const q = p.map((a) => this.geser(a));
    const n = q.length;
    const mid = (a: Titik, b: Titik) => `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`;
    let d = `M${mid(q[n - 1], q[0])}`;
    for (let i = 0; i < n; i++) d += `Q${f(q[i][0])} ${f(q[i][1])} ${mid(q[i], q[(i + 1) % n])}`;
    this.tulis(d + "Z", this.kotak(q), g);
  }

  /** Garis terbuka yang halus. */
  tarik(p: Titik[], g: Gaya) {
    const q = p.map((a) => this.geser(a));
    let d = `M${f(q[0][0])} ${f(q[0][1])}`;
    for (let i = 1; i < q.length - 1; i++)
      d += `Q${f(q[i][0])} ${f(q[i][1])} ${f((q[i][0] + q[i + 1][0]) / 2)} ${f((q[i][1] + q[i + 1][1]) / 2)}`;
    const e = q[q.length - 1];
    this.tulis(d + `L${f(e[0])} ${f(e[1])}`, this.kotak(q), g);
  }

  /** Bentuk tertutup dari ruas-ruas halus; pertemuan antar ruas tetap menyudut. */
  ruas(r: Titik[][], g: Gaya) {
    const { d, semua } = this.jalur(r);
    this.tulis(d, this.kotak(semua), g);
  }

  /** Seperti `ruas`, tetapi ujungnya tidak disambung. */
  garisRuas(r: Titik[][], g: Gaya) {
    const { d, semua } = this.jalur(r);
    this.tulis(d.slice(0, -1), this.kotak(semua), g);
  }

  /** Daftarkan bentuk sebagai pemotong; mengembalikan nilai `klip`. */
  klip(r: Titik[][]): string {
    const id = `p${this.defs.length}`;
    this.defs.push(`<clipPath id="${id}"><path d="${this.jalur(r).d}"/></clipPath>`);
    return id;
  }

  private jalur(r: Titik[][]) {
    const semua: Titik[] = [];
    let d = "";
    for (const run of r) {
      const q = run.map((a) => this.geser(a));
      semua.push(...q);
      d += `${d ? "L" : "M"}${f(q[0][0])} ${f(q[0][1])}`;
      for (let i = 1; i < q.length - 1; i++) {
        const akhir = i === q.length - 2;
        const e = akhir ? q[i + 1] : ([(q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2] as Titik);
        d += `Q${f(q[i][0])} ${f(q[i][1])} ${f(e[0])} ${f(e[1])}`;
      }
      if (q.length === 2) d += `L${f(q[1][0])} ${f(q[1][1])}`;
    }
    return { d: d + "Z", semua };
  }

  poligon(p: Titik[], g: Gaya) {
    this.ruas(p.map((a, i) => [a, p[(i + 1) % p.length]]), g);
  }

  /** Bidang kotak kecil tanpa goyangan (nitik), digabung jadi satu path. */
  petak(p: Titik[], s: number, g: Gaya) {
    const d = p.map(([x, y]) => `M${f(x)} ${f(y)}h${f(s)}v${f(s)}h${f(-s)}Z`).join("");
    if (d) this.tulis(d, [0, 0, this.W - 2, this.H - 2], g);
  }

  /** Cecek: titik-titik malam. Digabung per panggilan supaya SVG ringkas. */
  cecek(p: Titik[], r: number, warna: string, z = 0) {
    let d = "";
    const tepi = r * this.t + 1;
    for (const a of p) {
      const [x0, y0] = this.geser(a);
      const x = ((x0 % this.W) + this.W) % this.W;
      const y = ((y0 % this.H) + this.H) % this.H;
      const xs = [x, ...(x < tepi ? [x + this.W] : x > this.W - tepi ? [x - this.W] : [])];
      const ys = [y, ...(y < tepi ? [y + this.H] : y > this.H - tepi ? [y - this.H] : [])];
      for (const i of xs) for (const j of ys) d += `M${f(i)} ${f(j)}h0`;
    }
    if (d) this.tulis(d, [2 * r, 2 * r, this.W - 2 * r - 4, this.H - 2 * r - 4], { garis: warna, tebal: r * 2, z });
  }

  bulat(x: number, y: number, r: number, g: Gaya) {
    this.lengkung(oval(x, y, r, r, 0, r > 14 ? 16 : 10), g);
  }

  /** Daftarkan tile lain sebagai isian; mengembalikan nilai `isi`. */
  isian(id: string, inner: string, w: number, h: number, skala: number, putar: number): string {
    this.defs.push(
      `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse" patternTransform="rotate(${f(putar)}) scale(${skala})">${inner}</pattern>`,
    );
    return `url(#${id})`;
  }

  inner(dasar: string): string {
    const isi = this.out.sort((a, b) => a.z - b.z || a.n - b.n).map((o) => o.s).join("");
    return `${this.defs.length ? `<defs>${this.defs.join("")}</defs>` : ""}<rect width="${this.W}" height="${this.H}" fill="${dasar}"/>${isi}`;
  }
}

/* ---------- bentuk dasar ---------- */

export function oval(cx: number, cy: number, rx: number, ry: number, a = 0, n = 14): Titik[] {
  // Kurva titik-tengah sedikit menyusut; imbangi supaya jari-jari sesuai.
  const k = 2 / (1 + Math.cos(Math.PI / n) ** 2);
  const c = Math.cos(a), s = Math.sin(a);
  return Array.from({ length: n }, (_, i) => {
    const x = Math.cos((i / n) * TAU) * rx * k;
    const y = Math.sin((i / n) * TAU) * ry * k;
    return [cx + x * c - y * s, cy + x * s + y * c] as Titik;
  });
}

/** Daun/kelopak runcing dari pangkal (x, y) ke arah a. */
export function daun(x: number, y: number, a: number, p: number, l: number, lekuk = 0): Titik[][] {
  const c = Math.cos(a), s = Math.sin(a);
  const T = (u: number, v: number): Titik => [x + u * c - v * s, y + u * s + v * c];
  const b = lekuk * l;
  return [
    [T(0, 0), T(p * 0.2, -l * 0.95 + b * 0.4), T(p * 0.65, -l + b), T(p, b)],
    [T(p, b), T(p * 0.65, l + b), T(p * 0.2, l * 0.95 + b * 0.4), T(0, 0)],
  ];
}

export function spiral(x: number, y: number, r: number, a: number, putaran: number, arah = 1, n = 18): Titik[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const k = i / n;
    const th = a + arah * k * putaran * TAU;
    const q = r * (1 - k * 0.88);
    return [x + Math.cos(th) * q, y + Math.sin(th) * q] as Titik;
  });
}
