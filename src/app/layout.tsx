import type { Metadata, Viewport } from "next";
import { Archivo, Onest } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const onest = Onest({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0F1418",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Suryaraj Fire Safety Enterprises | Protecting Lives & Property",
  description:
    "Suryaraj Fire Safety Enterprises, Indore — BIS IS 15683 & IS 908 certified fire extinguishers, automatic hose reels, BS 336 gunmetal landing valves, and deluge suppression systems.",
  keywords: [
    "Suryaraj Fire Safety Enterprises",
    "Fire Extinguisher Indore",
    "Fire Hydrant Landing Valve BS 336",
    "BIS IS 908",
    "IS 15683",
    "Industrial Fire Safety Equipment",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${onest.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
