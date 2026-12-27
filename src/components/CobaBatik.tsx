"use client";

import { useState } from "react";
import { useLang, useT } from "@/components/LangProvider";
import { MOTIF, WARNA } from "@/data/coba";
import { aset, PEMBATIK } from "@/lib/config";
import { localePath } from "@/lib/i18n";

/** Pratinjau pola: motif × warna, dari ubin yang sudah digambar saat build. */
export default function CobaBatik() {
  const t = useT();
  const lang = useLang();
  const [m, setM] = useState(MOTIF[0]);
  const [w, setW] = useState<(typeof WARNA)[number]>(WARNA[0]);
  const warna = t<string>(w.nama, w.namaEn);
  return (
    <div>
      <div
        role="img"
        aria-label={t(`Pola ${m.nama}, ${warna}`, `${m.nama} pattern, ${warna}`)}
        className="mx-auto aspect-square w-full max-w-[26rem] rounded-2xl"
        style={{ backgroundImage: `url(${aset(`/tile/${m.id}-${w.id}.svg`)})`, backgroundSize: "62%" }}
      />
      <div role="group" aria-label={t("Pilih motif", "Choose a motif")} className="mt-4 flex flex-wrap justify-center gap-2">
        {MOTIF.map((x) => (
          <button key={x.id} type="button" aria-pressed={x.id === m.id} onClick={() => setM(x)} className="pilihan">{x.nama}</button>
        ))}
      </div>
      <div role="group" aria-label={t("Pilih warna", "Choose colours")} className="mt-2 flex flex-wrap justify-center gap-2">
        {WARNA.map((x) => (
          <button key={x.id} type="button" aria-pressed={x.id === w.id} aria-label={t<string>(x.nama, x.namaEn)} title={t<string>(x.nama, x.namaEn)} onClick={() => setW(x)} className="pilihan">
            <span aria-hidden className="flex overflow-hidden rounded border border-black/25">
              {x.warna.map((c) => <span key={c} className="h-5 w-4" style={{ background: c }} />)}
            </span>
          </button>
        ))}
      </div>
      {PEMBATIK && (
        <p className="mt-4 text-center text-sm">
          <a className="tautan" href={`${PEMBATIK}${localePath(lang, "/pola")}?motif=${m.id}&palet=${w.id}`}>{t("Lanjutkan pola ini di Pembatik", "Continue this pattern in Pembatik")}</a>
        </p>
      )}
    </div>
  );
}
