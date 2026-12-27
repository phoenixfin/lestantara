import { MOTIF, WARNA } from "@/data/coba";
import { RESEP_AWAL, tileSvg } from "@/lib/batik";

// Semua ubin digambar saat build, jadi mesin pola tidak ikut terkirim ke browser.
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => MOTIF.flatMap((m) => WARNA.map((w) => ({ berkas: `${m.id}-${w.id}.svg` })));

export async function GET(_: Request, { params }: { params: Promise<{ berkas: string }> }) {
  const [m, w] = (await params).berkas.replace(".svg", "").split("-");
  const motif = MOTIF.find((x) => x.id === m)?.id;
  if (!motif) return new Response("Tidak ditemukan", { status: 404 });
  return new Response(tileSvg({ ...RESEP_AWAL, motif, palet: w }), { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" } });
}
