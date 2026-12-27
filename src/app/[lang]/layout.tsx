import type { Metadata, Viewport } from "next";
import { Noto_Sans_Balinese, Noto_Sans_Batak, Noto_Sans_Buginese, Noto_Sans_Javanese, Noto_Sans_Sundanese, Plus_Jakarta_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import LangProvider from "@/components/LangProvider";
import Navbar from "@/components/Navbar";
import { KAIN_SUMBER, SITE, siteText } from "@/lib/config";
import { isLang, LANGS, translator } from "@/lib/i18n";
import { getLang } from "@/lib/lang";
import "../globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const javanese = Noto_Sans_Javanese({ subsets: ["javanese"], variable: "--font-javanese", display: "swap", preload: false });
const sundanese = Noto_Sans_Sundanese({ subsets: ["sundanese"], variable: "--font-sundanese", display: "swap", preload: false });
const balinese = Noto_Sans_Balinese({ subsets: ["balinese"], variable: "--font-balinese", display: "swap", preload: false });
const buginese = Noto_Sans_Buginese({ subsets: ["buginese"], weight: "400", variable: "--font-buginese", display: "swap", preload: false });
const batak = Noto_Sans_Batak({ subsets: ["batak"], weight: "400", variable: "--font-batak", display: "swap", preload: false });
const HURUF = [jakarta, javanese, sundanese, balinese, buginese, batak].map((f) => f.variable).join(" ");

export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const { tagline, description } = siteText(lang);
  const title = `${SITE.name}: ${tagline}`;
  return {
    metadataBase: new URL(SITE.url),
    title: { default: title, template: `%s · ${SITE.name}` },
    description,
    openGraph: { title, description, locale: lang === "en" ? "en_GB" : "id_ID", type: "website", images: ["/kain/og.jpg"] },
  };
}
export const viewport: Viewport = { themeColor: "#0f1a30" };

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = translator(lang);
  return (
    <html lang={lang} className={HURUF}>
      <body className="flex min-h-dvh flex-col">
        <LangProvider lang={lang}>
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-white">{t("Lewati ke konten", "Skip to content")}</a>
          <Navbar />
          <main id="main" className="flex-1">{children}</main>
          <footer className="border-t border-line">
            <div className="container-page flex flex-wrap justify-between gap-x-10 gap-y-3 py-8 text-sm text-muted">
              <p>{SITE.name}. {siteText(lang).tagline}.</p>
              <p>
                {t("Foto kain: ", "Cloth photo: ")}
                <a href={KAIN_SUMBER} className="tautan">Alas-alasan, RV-847-100</a>
                {t(", Nationaal Museum van Wereldculturen, domain publik. Diputar dan dipotong.", ", Nationaal Museum van Wereldculturen, public domain. Rotated and cropped.")}
              </p>
            </div>
          </footer>
        </LangProvider>
      </body>
    </html>
  );
}
