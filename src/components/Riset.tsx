import type { Metadata } from "next";
import DaftarRiset from "@/components/DaftarRiset";
import { KONTAK, SITE } from "@/lib/config";
import { alternates, translator, type Lang } from "@/lib/i18n";

export function metaRiset(lang: Lang): Metadata {
  const t = translator(lang);
  const title = `${t("Tawaran riset", "Research topics")} · ${SITE.name}`;
  const description = t("Topik skripsi, tesis, dan kolaborasi tentang aksara, batik, bahasa daerah, tenun, dan wayang.", "Thesis and collaboration topics on Indonesian scripts, batik, regional languages, weaving and wayang.");
  return { title, description, alternates: alternates(lang, "/riset"), openGraph: { title, description, locale: lang === "en" ? "en_GB" : "id_ID", type: "website", images: [`${SITE.url}/kain/og.jpg`] } };
}

export default function Riset({ lang }: { lang: Lang }) {
  const t = translator(lang);
  return (
    <>
      <div className="container-page pb-10 pt-14 sm:pt-20">
        <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">{t("Cari topik riset? Mulai dari sini.", "Looking for a research topic? Start here.")}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">{t("Pertanyaan yang masih terbuka di lima proyek kami, untuk mahasiswa, dosen, dan mitra budaya. Pilih satu, atau ubah sesuai minatmu.", "Open questions from our five projects, for students, lecturers and cultural partners. Pick one, or shape it to your interest.")}</p>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted">{t("Jenjangnya hanya perkiraan. Sebelum mengajukan proposal, periksa kembali penelitian terbaru dan lisensi datanya.", "Levels are only a guide. Before writing a proposal, check recent work and the data licences.")}</p>
      </div>
      <DaftarRiset />
      <section className="mt-16 bg-kain text-white" aria-labelledby="judul-gabung">
        <div className="container-page grid gap-x-12 gap-y-8 py-16 lg:grid-cols-[1fr_1.4fr]">
          <h2 id="judul-gabung" className="h2">{t("Tertarik dengan salah satunya?", "Interested in one of these?")}</h2>
          <div>
            <p className="max-w-xl text-lg leading-relaxed">{t("Tulis kode topiknya, latar belakangmu, dan apa yang ingin kamu coba. Punya topik sendiri, data, atau koleksi yang bisa diteliti? Kirim juga.", "Tell us the topic code, your background and what you would like to try. Have your own topic, data or a collection to study? Send that too.")}</p>
            <a href={`mailto:${KONTAK.email}?subject=${encodeURIComponent(t("Kolaborasi riset Lestantara", "Lestantara research collaboration"))}`} className="btn mt-6 bg-white text-ink hover:bg-mori">{t("Kirim email", "Send an email")}</a>
            <p className="mt-3 text-sm text-white/85">{KONTAK.email}</p>
          </div>
        </div>
      </section>
    </>
  );
}
