// app/layout.tsx
import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

import { Playfair_Display, Inter } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700', '900'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "NOZIAH Academy - Agence de Prestige & Formation d'Exception",
    template: "%s | NOZIAH Academy",
  },
  description: "Agence d'excellence spécialisée dans l'organisation d'événements prestigieux, la conciergerie de luxe et la formation d'hôtesses et ambassadeurs d'exception.",
  keywords: [
    "agence prestige", "événements luxe", "hôtesses haut de gamme",
    "conciergerie luxe", "formation hôtesses", "événementiel prestige",
    "NOZIAH Academy", "Paris luxe", "hospitality de luxe"
  ],
  authors: [{ name: "NOZIAH Academy" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://www.noziah.com", // Remplace par ton domaine réel
    siteName: "NOZIAH Academy",
    images: [
      {
        url: "/og-image.jpg", // Ajoute une belle image Open Graph dans public/
        width: 1200,
        height: 630,
        alt: "NOZIAH Academy - L'Art de l'Accueil Prestige",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NOZIAH Academy - Agence de Prestige",
    description: "Organisation d'événements d'exception et formation de talents haut de gamme.",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#000000",
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${inter.variable}`}
      suppressHydrationWarning // Utile si tu utilises des thèmes plus tard
    >
      <body className="bg-prestige-black font-sans antialiased min-h-screen overflow-x-hidden">
        <Navbar />

        <main id="main-content" className="relative">
          {children}
        </main>

        <Footer />

        {/* Optionnel : Skip to content pour l'accessibilité (très bon pour SEO) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-yellow-500 text-black px-4 py-2 rounded-full z-[100] font-medium"
        >
          Aller au contenu principal
        </a>
      </body>
    </html>
  );
}