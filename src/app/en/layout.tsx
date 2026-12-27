import Kerangka, { metaSitus } from "@/components/Kerangka";

export const metadata = metaSitus("en");
export const viewport = { themeColor: "#0f1a30" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Kerangka lang="en">{children}</Kerangka>;
}
