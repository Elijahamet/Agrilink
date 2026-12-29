import type { Metadata } from "next";
import { Instrument_Sans, Outfit, Red_Hat_Mono } from "next/font/google";
import { AgrilinkProvider } from "@/components/AgrilinkStore";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const redHatMono = Red_Hat_Mono({
  variable: "--font-red-hat-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Agrilink — Produce Exchange",
  description:
    "Direct farm-to-market produce exchange connecting verified smallholder farms and regional buyers with weather-informed pickup scheduling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${instrumentSans.variable} ${redHatMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#f4f4ef] text-[#1a1c19] font-sans">
        <AgrilinkProvider>{children}</AgrilinkProvider>
      </body>
    </html>
  );
}
