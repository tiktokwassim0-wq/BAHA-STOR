import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "BAHA STOR | Boutique en ligne",
  description: "Découvrez une sélection de produits pour votre quotidien.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}