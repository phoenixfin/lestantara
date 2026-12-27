import Link from "next/link";
import Kerangka from "@/components/Kerangka";
import { SITE } from "@/lib/config";

export const metadata = { title: `404 · ${SITE.name}` };

export default function TidakDitemukan() {
  return (
    <Kerangka lang="id">
      <section className="container-page py-24">
        <h1 className="h2">Halaman tidak ditemukan</h1>
        <p className="mt-4"><Link href="/" className="tautan">Kembali ke beranda</Link></p>
        <p className="mt-8 text-muted" lang="en">Page not found. <Link href="/en" className="tautan">Go to the English home page</Link></p>
      </section>
    </Kerangka>
  );
}
