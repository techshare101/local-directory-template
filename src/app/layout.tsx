import { ContactMetrics } from '@/components/contact-metrics'
import { getLocale } from '@/lib/server-locale'
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PwaInstall } from "@/components/pwa-install";
import { SEO } from "@/lib/site.config";
import { LocaleProvider } from "@/lib/locale-context";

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
    default: SEO.titleDefault,
    template: SEO.titleTemplate,
  },
  description: SEO.description,
  keywords: SEO.keywords,
  verification: { google: process.env.ISLADR_GOOGLE_VERIFICATION },
  manifest: '/manifest.webmanifest',
  applicationName: 'Isla DR',
  appleWebApp: {
    capable: true,
    title: 'Isla DR',
    statusBarStyle: 'default',
  },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180' }],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#073e40',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={await getLocale()}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LocaleProvider>
          <Header />
          <main className="w-full flex-1 px-4 sm:px-6 lg:px-10 py-6">
            {children}
          </main>
          <Footer />
          <PwaInstall />
          <ContactMetrics />
        </LocaleProvider>
      </body>
    </html>
  );
}
