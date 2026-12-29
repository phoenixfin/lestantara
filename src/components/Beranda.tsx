import CobaAksara from "@/components/CobaAksara";
import CobaBatik from "@/components/CobaBatik";
import { AKSANTARA, aset, BAHANUSA, BAYANGKIT, DATASET, KONTAK, PEMBATIK, SITE, SONGKETIK } from "@/lib/config";
import Link from "@/components/LocaleLink";
import { localePath, translator, type Lang } from "@/lib/i18n";

// Gambar memakai <img> biasa karena GitHub Pages tidak punya pengoptimal gambar; ukuran kecilnya sudah disiapkan di public/kain.
/* eslint-disable @next/next/no-img-element */
export default function Beranda({ lang }: { lang: Lang }) {
  const t = translator(lang);
  const ke = (situs: string, p: string) => situs + (localePath(lang, p) === "/" ? "" : localePath(lang, p));

  // Satu baris per tujuan: [judul, [teks Aksantara, alamat], [teks Pembatik, alamat]]
  const tujuan: [string, [string, string], [string, string]][] = [
    [
      t("Mengenali", "Learn"),
      [t("Sejarah, wilayah, dan tabel huruf tiap aksara", "The history, region and letters of each script"), "/aksara"],
      [t("Ensiklopedia motif, daerah, dan teknik batik", "An encyclopedia of batik motifs, regions and techniques"), "/motif"],
    ],
    [
      t("Berkarya", "Take part"),
      [t("Menyumbang tulisan tangan untuk dataset", "Donate handwriting to the dataset"), "/kontribusi"],
      [t("Merancang pola atau mengubah foto menjadi batik", "Design a pattern or turn a photo into batik"), "/pola"],
    ],
    [
      t("Meneliti", "Research"),
      [t("Dataset terbuka dan 7 publikasi", "An open dataset and 7 publications"), "/publikasi"],
      [t("118 pola arsip sebelum 1891 dan 2 publikasi", "118 archive patterns from before 1891 and 2 publications"), "/publikasi"],
    ],
  ];

  const rintisan = [
    {
      nama: "Bahanusa", situs: BAHANUSA, latar: "bg-[#1f5c46]",
      isi: t("Rekam bahasa Jawa atau Sunda dengan logatmu, dalam bentuk akrab dan hormat.", "Record Javanese or Sundanese in your own accent, in familiar and respectful forms."),
      ajakan: t("Coba rekam suaramu", "Try recording your voice"),
      gambar: (
        <span lang="jv" className="flex h-52 flex-col justify-center gap-2 bg-[#123a2c] px-6 text-2xl font-extrabold leading-tight tracking-tight">
          <span>Kowe wis mangan?</span>
          <span className="text-[#f3c08a]">Panjenengan sampun dhahar?</span>
        </span>
      ),
    },
    {
      nama: "Songketik", situs: SONGKETIK, latar: "bg-[#6b2148]",
      isi: t("Rancang motif songket atau ikat benang demi benang, dan lihat apakah bisa ditenun.", "Design a songket or ikat motif thread by thread, and see whether it can be woven."),
      ajakan: t("Mulai menenun", "Start weaving"),
      gambar: <img src={aset("/rintisan/songket.webp")} alt={t("Kain songket berbenang emas dari awal abad ke-19", "Songket cloth with gold thread, early 19th century")} loading="lazy" className="h-52 w-full object-cover" />,
    },
    {
      nama: "Bayangkit", situs: BAYANGKIT, latar: "bg-[#8a3b12]",
      isi: t("Mainkan bayangan wayang di kelir, dan kenali dua belas tokoh Ramayana.", "Play wayang shadows on the screen, and meet twelve characters of the Ramayana."),
      ajakan: t("Buka panggung", "Open the stage"),
      gambar: (
        <span className="flex h-52 items-end justify-center bg-[radial-gradient(ellipse_70%_95%_at_50%_35%,#ffe9b0,#f7c869_40%,#d98a33_80%,#b8661f)]">
          <img src={aset("/rintisan/hanoman.webp")} alt={t("Bayangan Hanoman di kelir", "Hanoman’s shadow on the screen")} loading="lazy" className="h-[88%] w-auto" />
        </span>
      ),
    },
  ];

  const status = [
    {
      judul: t("Sudah bisa dipakai", "Ready to use"),
      isi: [
        t("Pengumpulan tulisan tangan dan rilis dataset", "Handwriting collection and dataset releases"),
        t("Generator pola batik, dengan aturan gambar dan bukan model AI", "The batik pattern generator, which follows drawing rules and is not an AI model"),
        t("Ensiklopedia aksara dan batik", "The script and batik encyclopedias"),
      ],
    },
    {
      judul: t("Masih uji coba", "Experimental"),
      isi: [
        t("Pembacaan aksara dari foto. Modelnya baru mengenal aksara Jawa dasar dan belum bisa diandalkan untuk tulisan tangan", "Reading scripts from photos. The model only knows basic Javanese letters and is not yet reliable on handwriting"),
        t("Transfer gaya batik. Modelnya dilatih dengan lukisan umum, belum khusus batik", "Batik style transfer. The model was trained on general paintings, not on batik"),
        t("Bahanusa, Songketik, dan Bayangkit. Alatnya bisa dicoba, tetapi isinya belum ditinjau ahli dan modelnya belum dilatih", "Bahanusa, Songketik and Bayangkit. The tools can be tried, but experts have not reviewed the content and no models have been trained"),
      ],
    },
    {
      judul: t("Butuh bantuan ahli", "Needs expert help"),
      isi: [
        t("Peninjauan makna motif dan isi ensiklopedia batik", "Reviewing motif meanings and the batik encyclopedia"),
        t("Peninjauan daftar kata dan bentuk huruf aksara daerah", "Reviewing the word lists and letter shapes of regional scripts"),
      ],
    },
  ];

  return (
    <>
      <section className="bg-kain text-white lg:grid lg:min-h-[38rem] lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col justify-center px-5 py-12 sm:px-8 lg:py-16 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-12">
          <h1 className="text-balance text-5xl font-extrabold leading-[1.02] tracking-tight xl:text-6xl">{t("Sehelai kain, sebaris aksara.", "One cloth, one line of script.")}</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/85">
            {t(
              `Batik dan aksara daerah sejak dulu berbagi tempat yang sama. ${SITE.name} menaungi proyek yang membantu keduanya, dan warisan lain di sekitarnya, tetap dikenal, dipakai, dan diteliti dengan bantuan AI.`,
              `Batik and regional scripts have long shared the same space. ${SITE.name} is home to projects that help keep both, and the heritage around them, known, used and studied with the help of AI.`,
            )}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#aksantara" className="btn bg-aksantara hover:bg-aksantara-dark">{t("Coba menulis aksara", "Try writing a script")}</a>
            <a href="#pembatik" className="btn bg-white text-pembatik hover:bg-mori">{t("Coba merancang batik", "Try designing batik")}</a>
          </div>
        </div>
        <div className="relative min-h-80 sm:min-h-[28rem]">
          <img
            src={aset("/kain/alas-alasan.webp")}
            srcSet={`${aset("/kain/alas-alasan-900.webp")} 900w, ${aset("/kain/alas-alasan.webp")} 1677w`}
            sizes="(min-width: 1024px) 55vw, 100vw"
            alt={t("Batik Alas-alasan: harimau, gajah, burung, dan hewan lain berwarna cokelat di atas biru nila", "Alas-alasan batik: tigers, elephants, birds and other animals in brown on indigo")}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </section>

      <section className="border-t-4 border-soga bg-kain text-white" aria-labelledby="tulisan">
        <div className="overflow-hidden">
          <img
            src={aset("/kain/tulisan.webp")}
            alt={t("Sebaris tulisan tangan aksara Jawa berwarna putih di tepi kain", "A line of handwritten Javanese script in white along the edge of the cloth")}
            width={1578}
            height={162}
            className="relative left-1/2 h-auto w-[118%] max-w-none -translate-x-1/2 sm:w-full"
          />
        </div>
        <div className="container-page grid gap-x-12 gap-y-3 py-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 id="tulisan" className="text-2xl font-extrabold leading-tight tracking-tight">{t("Tulisan ini ada di tepi kain yang sama.", "This line runs along the edge of the same cloth.")}</h2>
          <p className="max-w-2xl leading-relaxed text-white/85">
            {t(
              "Kain Alas-alasan ini dibuat sebelum 1891 dan kini tersimpan di museum di Belanda. Model kami belum bisa membaca tulisan tangan seperti ini. ",
              "This Alas-alasan cloth was made before 1891 and is now in a museum collection in the Netherlands. Our model cannot read handwriting like this yet. ",
            )}
            <a href={`mailto:${KONTAK.email}?subject=${encodeURIComponent(t("Tulisan di kain Alas-alasan", "The inscription on the Alas-alasan cloth"))}`} className="tautan">{t("Kalau kamu bisa, beri tahu kami bunyinya.", "If you can, tell us what it says.")}</a>
          </p>
        </div>
      </section>

      <div className="grid text-white lg:grid-cols-2">
        <section id="aksantara" className="bg-aksantara px-5 py-14 sm:px-8 lg:py-20" aria-labelledby="judul-aksantara">
          <div className="mx-auto max-w-lg">
            <h2 id="judul-aksantara" className="text-4xl font-extrabold tracking-tight sm:text-5xl">Aksantara</h2>
            <p className="mb-8 mt-4 text-lg leading-relaxed lg:min-h-[5.5rem]">{t("Menghimpun tulisan tangan aksara daerah supaya komputer, dan generasi berikutnya, bisa membacanya.", "Collecting handwriting in regional scripts so that computers, and the next generation, can read them.")}</p>
            <CobaAksara />
            <p className="mt-8 text-center"><a href={ke(AKSANTARA, "/")} className="btn bg-white text-aksantara-dark hover:bg-mori">{t("Buka Aksantara", "Open Aksantara")}</a></p>
          </div>
        </section>
        <section id="pembatik" className="bg-pembatik px-5 py-14 sm:px-8 lg:py-20" aria-labelledby="judul-pembatik">
          <div className="mx-auto max-w-lg">
            <h2 id="judul-pembatik" className="text-4xl font-extrabold tracking-tight sm:text-5xl">Pembatik</h2>
            <p className="mb-8 mt-4 text-lg leading-relaxed lg:min-h-[5.5rem]">{t("Mengenalkan motif batik dan ceritanya, serta menyediakan alat untuk merancang pola sendiri.", "Introducing batik motifs and their stories, with tools for designing patterns of your own.")}</p>
            <CobaBatik />
            <p className="mt-8 text-center">
              {PEMBATIK ? <a href={ke(PEMBATIK, "/")} className="btn bg-white text-pembatik-dark hover:bg-mori">{t("Buka Pembatik", "Open Pembatik")}</a> : <b>{t("Situs lengkapnya segera tayang.", "The full site is coming soon.")}</b>}
            </p>
          </div>
        </section>
      </div>

      <section id="rintisan" className="container-page pt-20" aria-labelledby="judul-rintisan">
        <h2 id="judul-rintisan" className="h2 max-w-2xl">{t("Tiga rintisan baru: bahasa, tenun, dan wayang", "Three new pilots: language, weaving and wayang")}</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {rintisan.map((r) => (
            <a key={r.nama} href={ke(r.situs, "/")} className={`group flex flex-col overflow-hidden rounded-2xl text-white ${r.latar}`}>
              {r.gambar}
              <span className="flex flex-1 flex-col p-6">
                <span className="text-3xl font-extrabold tracking-tight">{r.nama}</span>
                <span className="mb-5 mt-3 leading-relaxed">{r.isi}</span>
                <span className="mt-auto font-bold underline underline-offset-4 group-hover:no-underline">{r.ajakan}</span>
              </span>
            </a>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          {t("Songket: Cooper Hewitt, domain publik. Siluet Hanoman: Fandi Zuliyanto, ", "Songket: Cooper Hewitt, public domain. Hanoman silhouette: Fandi Zuliyanto, ")}
          <a href="https://commons.wikimedia.org/wiki/File:Hanoman.svg" className="underline">Wikimedia Commons</a>, CC BY-SA 4.0.
        </p>
      </section>

      <section className="container-page py-20" aria-labelledby="judul-tujuan">
        <h2 id="judul-tujuan" className="h2 max-w-2xl">{t("Tiga cara untuk terlibat di Aksantara dan Pembatik", "Three ways into Aksantara and Pembatik")}</h2>
        <div className="mt-10 border-b border-line">
          {tujuan.map(([judul, a, b]) => (
            <div key={judul} className="grid gap-x-10 gap-y-4 border-t border-line py-7 md:grid-cols-[10rem_1fr_1fr]">
              <h3 className="text-2xl font-extrabold tracking-tight">{judul}</h3>
              <p className="leading-relaxed">
                <b className="block text-sm text-aksantara-dark">Aksantara</b>
                <a href={ke(AKSANTARA, a[1])} className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-current">{a[0]}</a>
              </p>
              <p className="leading-relaxed">
                <b className="block text-sm text-pembatik">Pembatik</b>
                {PEMBATIK ? <a href={ke(PEMBATIK, b[1])} className="underline decoration-line decoration-2 underline-offset-4 hover:decoration-current">{b[0]}</a> : b[0]}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-6"><a href={DATASET} className="tautan">{t("Unduh dataset aksara di Mendeley Data", "Download the script dataset from Mendeley Data")}</a></p>
      </section>

      <section id="status" className="bg-mori" aria-labelledby="judul-status">
        <div className="container-page py-20">
          <h2 id="judul-status" className="h2">{t("Sampai mana sekarang", "Where things stand")}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {status.map((s) => (
              <div key={s.judul}>
                <h3 className="text-xl font-extrabold tracking-tight">{s.judul}</h3>
                <ul className="mt-4 space-y-3 leading-relaxed text-ink/85">
                  {s.isi.map((x) => <li key={x}>{x}.</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="kolaborasi" className="bg-kain text-white" aria-labelledby="judul-kolaborasi">
        <div className="container-page grid gap-x-12 gap-y-6 py-20 lg:grid-cols-[1.2fr_1fr]">
          <h2 id="judul-kolaborasi" className="h2">{t("Kami mencari pembaca aksara, pembatik, peneliti, dan museum.", "We are looking for script readers, batik makers, researchers and museums.")}</h2>
          <div>
            <p className="leading-relaxed text-white/85">
              {t("Koreksi satu makna motif atau satu bentuk huruf sudah sangat membantu. Lestantara dikelola oleh ", "Correcting a single motif meaning or letter shape already helps. Lestantara is run by the ")}
              {t(KONTAK.tim, KONTAK.timEn)}.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/riset" className="btn bg-white text-ink hover:bg-mori">{t("Lihat tawaran riset", "See research topics")}</Link>
              <a href={`mailto:${KONTAK.email}`} className="btn border-2 border-white hover:bg-white hover:text-ink">{t("Kirim email", "Send an email")}</a>
            </div>
            <p className="mt-3 text-sm text-white/85">{KONTAK.email}</p>
          </div>
        </div>
      </section>
    </>
  );
}
