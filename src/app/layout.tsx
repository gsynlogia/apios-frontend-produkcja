import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://apios.pl"),
  title: {
    default: "APIOS — SEO, katalogi firm, narzędzia marketingowe i AI",
    template: "%s | APIOS",
  },
  description:
    "APIOS — SEO, katalogi firm, narzędzia marketingowe dla SEO i social media, automatyzacje AI oraz agenci AI z n8n. Widoczność, dane i automatyzacja dla Twojej firmy.",
  keywords: [
    "APIOS",
    "SEO",
    "pozycjonowanie",
    "katalogi firm",
    "narzędzia marketingowe",
    "automatyzacja AI",
    "agenci AI",
    "n8n",
    "marketing online",
    "social media",
  ],
  authors: [{ name: "APIOS", url: "https://apios.pl" }],
  creator: "APIOS",
  publisher: "APIOS",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: {
    canonical: "https://apios.pl",
    languages: {
      pl: "https://apios.pl",
      en: "https://apios.pl/en",
      "x-default": "https://apios.pl",
    },
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "https://apios.pl",
    siteName: "APIOS",
    title: "APIOS — SEO, katalogi firm, narzędzia marketingowe i AI",
    description: "Widoczność, dane i automatyzacja AI dla Twojej firmy.",
  },
  twitter: {
    card: "summary_large_image",
    title: "APIOS",
    description: "SEO, katalogi firm, narzędzia marketingowe, automatyzacje AI i agenci AI z n8n.",
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  manifest: "/manifest.json",
  appleWebApp: { capable: true, title: "APIOS", statusBarStyle: "default" },
  category: "Technology",
};

export const viewport = {
  themeColor: "#0a0e1a",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
