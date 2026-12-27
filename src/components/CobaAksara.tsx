"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLang, useT } from "@/components/LangProvider";
import { AKSARA } from "@/data/coba";
import { AKSANTARA } from "@/lib/config";
import { localePath } from "@/lib/i18n";

type Titik = [number, number];

/** Kanvas kecil untuk menjiplak satu huruf. Goresan hanya ada di layar, tidak dikirim ke mana pun. */
export default function CobaAksara() {
  const t = useT();
  const lang = useLang();
  const [pilih, setPilih] = useState<(typeof AKSARA)[number]>(AKSARA[0]);
  const [ada, setAda] = useState(false);
  const kanvas = useRef<HTMLCanvasElement>(null);
  const goresan = useRef<Titik[][]>([]);
  const menulis = useRef(false);

  const gambar = useCallback(() => {
    const c = kanvas.current;
    const x = c?.getContext("2d");
    if (!c || !x) return;
    x.clearRect(0, 0, c.width, c.height);
    x.lineCap = x.lineJoin = "round";
    x.strokeStyle = "#17110c";
    x.lineWidth = c.width * 0.035;
    for (const g of goresan.current) {
      x.beginPath();
      x.moveTo(g[0][0] * c.width, g[0][1] * c.height);
      // Titik tunggal tetap terlihat karena ujung garis membulat.
      for (const [a, b] of g.length > 1 ? g.slice(1) : g) x.lineTo(a * c.width, b * c.height);
      x.stroke();
    }
  }, []);

  useEffect(() => {
    const c = kanvas.current;
    if (!c) return;
    const ro = new ResizeObserver(() => {
      c.width = c.height = Math.round(c.clientWidth * Math.min(window.devicePixelRatio || 1, 3));
      gambar();
    });
    ro.observe(c);
    return () => ro.disconnect();
  }, [gambar]);

  const hapus = () => {
    goresan.current = [];
    setAda(false);
    gambar();
  };
  const titik = (e: React.PointerEvent<HTMLCanvasElement>): Titik => {
    const r = e.currentTarget.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
  };
  const nama = t<string>(pilih.nama, pilih.namaEn);

  return (
    <div>
      <div className="relative mx-auto aspect-square w-full max-w-[26rem] overflow-hidden rounded-2xl bg-mori">
        <span aria-hidden className="absolute inset-0 flex select-none items-center justify-center text-[clamp(9rem,34vw,14rem)] leading-none text-aksantara/20" style={{ fontFamily: `var(${pilih.font}), serif` }}>
          {pilih.huruf}
        </span>
        <canvas
          ref={kanvas}
          role="img"
          aria-label={t(`Kanvas untuk menjiplak huruf ${pilih.bunyi} aksara ${nama}`, `Canvas for tracing the ${nama} letter ${pilih.bunyi}`)}
          className="absolute inset-0 h-full w-full cursor-crosshair touch-none"
          onPointerDown={(e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            menulis.current = true;
            goresan.current.push([titik(e)]);
            setAda(true);
            gambar();
          }}
          onPointerMove={(e) => {
            if (!menulis.current) return;
            goresan.current.at(-1)?.push(titik(e));
            gambar();
          }}
          onPointerUp={() => (menulis.current = false)}
          onPointerCancel={() => (menulis.current = false)}
        />
        <p className="pointer-events-none absolute left-4 top-3.5 text-sm font-bold text-ink">{nama}, <i>{pilih.bunyi}</i></p>
        {ada ? (
          <button type="button" onClick={hapus} className="absolute right-2 top-1 min-h-11 px-3 text-sm font-bold text-ink underline underline-offset-4">{t("Hapus", "Clear")}</button>
        ) : (
          <p className="pointer-events-none absolute inset-x-0 bottom-3.5 text-center text-sm text-muted">{t("Jiplak dengan jari atau mouse", "Trace it with a finger or mouse")}</p>
        )}
      </div>
      <div role="group" aria-label={t("Pilih aksara", "Choose a script")} className="mt-4 flex flex-wrap justify-center gap-2">
        {AKSARA.map((a) => (
          <button
            key={a.id}
            type="button"
            aria-pressed={a.id === pilih.id}
            onClick={() => {
              setPilih(a);
              hapus();
            }}
            className="pilihan"
          >
            {t<string>(a.nama, a.namaEn)}
          </button>
        ))}
      </div>
      <p className="mt-4 text-center text-sm">
        {t("Coretan di sini tidak disimpan.", "Nothing you draw here is saved.")}{" "}
        <a className="tautan" href={`${AKSANTARA}${localePath(lang, "/kontribusi")}?aksara=${pilih.id}`}>{t("Sumbangkan tulisanmu di Aksantara", "Donate your handwriting on Aksantara")}</a>
      </p>
    </div>
  );
}
