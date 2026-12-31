import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mulai Kelas: Generator Aktivitas Pembuka Kelas",
  description:
    "Temukan tiga ide aktivitas pembuka kelas berbasis template lokal sesuai mata pelajaran, jenjang, durasi, topik, dan tujuan belajar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={geistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
