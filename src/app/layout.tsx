import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Oleh-Oleh Madiun — UX/UI Case Study Portfolio | Katalog Oleh-Oleh Khas Madiun",
  description:
    "Portofolio studi kasus UX/UI Design Thinking untuk Oleh-Oleh Madiun, platform katalog digital toko dan produk oleh-oleh khas Madiun.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#18202c]">
        {children}
      </body>
    </html>
  );
}
