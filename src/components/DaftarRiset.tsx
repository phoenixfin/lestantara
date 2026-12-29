"use client";

import { useState } from "react";
import { useLang, useT } from "@/components/LangProvider";
import { BIDANG, RISET, TINGKAT, type Bidang, type Tingkat } from "@/data/riset";
import { KONTAK } from "@/lib/config";
import { localePath } from "@/lib/i18n";

const TOMBOL = "min-h-11 rounded-lg border border-ink/30 bg-mori px-3.5 text-sm font-bold transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white";

function Saring<T extends string>({ label, opsi, nilai, ubah }: { label: string; opsi: Record<T, [string, string]>; nilai: T | null; ubah: (v: T | null) => void }) {
  const t = useT();
  return (
    <fieldset>
      <legend className="text-sm font-bold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className={TOMBOL} aria-pressed={nilai === null} onClick={() => ubah(null)}>{t("Semua", "All")}</button>
        {(Object.keys(opsi) as T[]).map((k) => <button key={k} type="button" className={TOMBOL} aria-pressed={nilai === k} onClick={() => ubah(k)}>{t(opsi[k][0], opsi[k][1])}</button>)}
      </div>
    </fieldset>
  );
}

/** Semua topik per proyek, bisa disaring menurut jenjang dan bidang. */
export default function DaftarRiset() {
  const t = useT();
  const lang = useLang();
  const [tingkat, setTingkat] = useState<Tingkat | null>(null);
  const [bidang, setBidang] = useState<Bidang | null>(null);
  const hasil = RISET.map((p) => ({ ...p, topik: p.topik.filter((x) => (!tingkat || x.tingkat.includes(tingkat)) && (!bidang || x.bidang.includes(bidang))) }));
  const jumlah = hasil.reduce((n, p) => n + p.topik.length, 0);
  const surat = (kode: string, judul: string) => `mailto:${KONTAK.email}?subject=${encodeURIComponent(`${t("Tawaran riset", "Research topic")} ${kode}: ${judul}`)}`;

  return (
    <>
      <div className="container-page space-y-5 print:hidden">
        <Saring label={t("Jenjang", "Level")} opsi={TINGKAT} nilai={tingkat} ubah={setTingkat} />
        <Saring label={t("Bidang", "Field")} opsi={BIDANG} nilai={bidang} ubah={setBidang} />
        <p role="status" className="font-bold">{t(`${jumlah} topik`, `${jumlah} ${jumlah === 1 ? "topic" : "topics"}`)}</p>
      </div>
      {hasil.map((p) => p.topik.length > 0 && (
        <section key={p.id} id={p.id} aria-labelledby={`riset-${p.id}`} className="mt-12">
          <div className={`text-white ${p.latar}`}>
            <div className="container-page flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-6">
              <h2 id={`riset-${p.id}`} className="text-3xl font-extrabold tracking-tight">{p.nama} <span className="block text-lg font-semibold tracking-normal sm:ml-2 sm:inline">{t(...p.tentang)}</span></h2>
              {p.situs && <a href={p.situs + (lang === "en" ? localePath(lang, "/").replace(/\/$/, "") : "")} className="tautan">{t("Buka situsnya", "Open the site")}</a>}
            </div>
          </div>
          <ul className="container-page grid md:grid-cols-2 md:gap-x-12">
            {p.topik.map((x) => (
              <li key={x.kode} id={x.kode} className="flex scroll-mt-20 break-inside-avoid flex-col border-b border-line py-8">
                <p className="text-sm font-semibold text-muted">{x.kode} · {x.tingkat.map((k) => t(...TINGKAT[k])).join(", ")}</p>
                <h3 className="mt-1 text-balance text-xl font-extrabold leading-snug tracking-tight">{t(...x.judul)}</h3>
                <p className="mt-3 leading-relaxed">{t(...x.isi)}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink/80">
                  <b>{t("Modal awal:", "To start with:")}</b> {t(...x.modal)}
                  {x.rujuk?.map(([nama, url], i) => <span key={url}>{i ? ", " : " "}<a href={url} className="underline underline-offset-2 hover:no-underline">{typeof nama === "string" ? nama : t(...nama)}</a></span>)}
                </p>
                <p className="mt-auto pt-4 text-sm print:hidden"><a href={surat(x.kode, t(...x.judul))} className="tautan" aria-label={t(`Tanyakan topik ${x.kode} lewat email`, `Ask about topic ${x.kode} by email`)}>{t("Tanyakan topik ini", "Ask about this topic")}</a></p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {jumlah === 0 && <p className="container-page py-12 text-lg">{t("Belum ada topik untuk gabungan ini. Coba longgarkan salah satu saringan.", "No topics for this combination yet. Try loosening one of the filters.")}</p>}
    </>
  );
}
