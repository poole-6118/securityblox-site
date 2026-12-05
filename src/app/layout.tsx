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
  title: "SecurityBlox | Enterprise Cybersecurity Consulting",
  description: "Security Engineering, Not Security Theater. We help cloud-first and regulated teams harden identity, reduce risk, and achieve compliance — without slowing delivery.",
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'SecurityBlox | Enterprise Cybersecurity Consulting',
    description: 'Security Engineering, Not Security Theater. Expert-led compliance and security services for cloud-first teams.',
    images: ['/og-image.png'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SecurityBlox | Enterprise Cybersecurity Consulting',
    description: 'Security Engineering, Not Security Theater.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
