import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRESENCE — Sua identidade. Sua voz. Sua presença.",
  description: "Desenvolva sua presença profissional com prática diária, orientação e feedback de inteligência artificial.",
  robots: { index: false, follow: false }, // beta fechado
};

export const viewport: Viewport = { themeColor: "#263F39" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
