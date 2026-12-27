import { notFound } from "next/navigation";

/** Alamat yang tidak dikenal, supaya halaman 404 tetap memakai menu dan bahasa situs. */
export default function AlamatLain() {
  notFound();
}
