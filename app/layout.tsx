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
  title: "X Downloader - Download Twitter Videos & Photos Free (HD/4K)",
  description: "The best free X Video Downloader (formerly Twitter). Save Twitter videos, GIFs, and photos in MP4/HD quality. No API key needed, unlimited downloads.",
  keywords: [
    "Twitter video downloader",
    "X video downloader",
    "Save Twitter videos",
    "Download X videos",
    "Twitter to MP4",
    "Download Twitter GIF",
    "Free Twitter downloader",
    "Online Twitter video downloader",
    "Twitter video download HD",
    "X photo downloader"
  ],
  openGraph: {
    title: "X Downloader - Download Twitter/X Videos Free",
    description: "Fast, free, and secure X (Twitter) video downloader. Save videos and photos in HD quality directly to your device.",
    type: "website",
    url: "https://xdownloader.app", // Placeholder or local
    siteName: "X Downloader",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "X Downloader - Download Twitter/X Videos",
    description: "The premium tool to download videos and photos from X.com (Twitter) for free.",
  },
  icons: {
    icon: "/favicon.ico",
  },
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
