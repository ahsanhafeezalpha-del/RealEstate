import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
}); 

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Meridian Estates | Luxury Real Estate",
    template: "%s | Meridian Estates",
  },
  description:
    "Meridian Estates is a premium real estate advisory for exceptional homes, private listings, and discerning buyers and sellers worldwide.",
  applicationName: "Meridian Estates",
  keywords: [
    "luxury real estate",
    "premium homes",
    "private listings",
    "real estate advisory",
    "luxury properties",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Meridian Estates",
    title: "Meridian Estates | Where Exceptional Living Begins",
    description:
      "A digital concierge for high-net-worth buyers, sellers, and investors seeking exceptional residences.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D0D0D",
};

const themeScript = `
(() => {
  try {
    const stored = localStorage.getItem('theme-preference');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored === 'light' || stored === 'dark' ? stored : (systemDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
  } catch {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

