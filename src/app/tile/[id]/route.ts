import { MOTIF, WARNA } from "@/data/coba";
import { RESEP_AWAL, tileSvg } from "@/lib/batik";

// Semua ubin digambar saat build, jadi mesin pola tidak ikut terkirim ke browser.
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => MOTIF.flatMap((m) => WARNA.map((w) => ({ id: `${m.id}-${w.id}` })));

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const [m, w] = (await params).id.split("-");
  const motif = MOTIF.find((x) => x.id === m)?.id;
  if (!motif) return new Response("Tidak ditemukan", { status: 404 });
  return new Response(tileSvg({ ...RESEP_AWAL, motif, palet: w }), { headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" } });
}
