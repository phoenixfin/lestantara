# Lestantara

Lestantara = lestari + nusantara. Halaman payung untuk [Aksantara](https://aksantara.ai.id) (aksara daerah) dan Pembatik (batik). Satu halaman, dua bahasa: Indonesia di `/`, Inggris di `/en`.

```powershell
npm install
npm run dev
```

## Deploy

Setiap push ke `main` dibangun dan dipasang ke GitHub Pages oleh `.github/workflows/pages.yml`. Situsnya statis (`output: "export"`), jadi tidak ada pengalihan bahasa otomatis; pengunjung memilih lewat tombol di menu.

## Mengubah

- **Nama situs:** `SITE.name` di `src/lib/config.ts`.
- **Alamat Pembatik:** isi repository variable `PEMBATIK_URL` di GitHub (lokal: `NEXT_PUBLIC_PEMBATIK_URL`), lalu jalankan ulang workflow. Selama kosong, situs menulis "segera tayang".
- **Isi halaman:** `src/components/Beranda.tsx`, dengan `t("Indonesia", "English")`.
- **Huruf, motif, dan warna yang bisa dicoba:** `src/data/coba.ts`.

`src/lib/batik/` disalin dari Pembatik. Kalau mesin polanya berubah di sana, salin ulang.

## Kredit

Foto kain: Alas-alasan, RV-847-100, Nationaal Museum van Wereldculturen, domain publik. Diputar 90 derajat supaya tulisannya tegak, lalu dipotong.
