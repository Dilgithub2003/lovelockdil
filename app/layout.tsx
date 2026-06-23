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
  title: {
    default: "Love Lock",
    template: "%s | Love Lock",
  },
  description: "Love Lock dating app — vendor portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full bg-ll-bg text-ll-text antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ll-bg text-ll-text">
        {children}
      </body>
    </html>
  );
}
