import Kerangka, { metaSitus } from "@/components/Kerangka";

export const metadata = metaSitus("id");
export const viewport = { themeColor: "#0f1a30" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Kerangka lang="id">{children}</Kerangka>;
}
