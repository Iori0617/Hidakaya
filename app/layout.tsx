import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "熱烈中華食堂日高屋 | ラーメン・中華そば・定食",
  description: "熱烈中華食堂日高屋の公式サイトです。中華そば390円（税込）をはじめ、安くて美味しいラーメン、定食、おつまみを豊富に取り揃えています。テイクアウトやちょい飲みにもご利用ください。",
  keywords: ["日高屋", "ラーメン", "中華", "定食", "ランチ", "ちょい飲み", "テイクアウト"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
