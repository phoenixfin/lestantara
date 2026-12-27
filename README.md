# Lestantara

Lestantara = lestari + nusantara. Halaman payung untuk [Aksantara](https://aksantara.ai.id) (aksara daerah) dan Pembatik (batik). Satu halaman, dua bahasa: Indonesia di `/`, Inggris di `/en`.

```powershell
npm install
npm run dev
```

## Mengubah

- **Nama situs:** `SITE.name` di `src/lib/config.ts`.
- **Alamat Pembatik:** isi `NEXT_PUBLIC_PEMBATIK_URL`. Selama kosong, situs menulis "segera tayang".
- **Isi halaman:** `src/app/[lang]/page.tsx`, dengan `t("Indonesia", "English")`.
- **Huruf, motif, dan warna yang bisa dicoba:** `src/data/coba.ts`.

`src/lib/batik/` disalin dari Pembatik. Kalau mesin polanya berubah di sana, salin ulang.

## Kredit

Foto kain: Alas-alasan, RV-847-100, Nationaal Museum van Wereldculturen, domain publik. Diputar 90 derajat supaya tulisannya tegak, lalu dipotong.
