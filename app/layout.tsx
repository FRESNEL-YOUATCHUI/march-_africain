import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marché Afrique — Achetez local, vivez mieux",
  description: "La marketplace africaine de confiance, pensée pour le mobile.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
