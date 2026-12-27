import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Space_Grotesk,
  JetBrains_Mono,
  Instrument_Serif
} from "next/font/google";
import "./globals.css";
import "./portfolio.css";
import { profile } from "@/content/profile";
import { AtmosphereProvider } from "@/components/AtmosphereProvider";
import { ShaderBackdrop } from "@/components/ShaderBackdrop";
import { WeatherLayer } from "@/components/WeatherLayer";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollGelCompanion } from "@/components/ScrollGelCompanion";
import { ThreeScrollStage } from "@/components/ThreeScrollStage";
import { CommandPalette } from "@/components/CommandPalette";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { AtmosphereDock } from "@/components/AtmosphereDock";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap"
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: `${profile.displayName} — ${profile.role}`,
  description: profile.subheadline,
  keywords: [
    "Python Backend Engineer",
    "Django Developer",
    "Django REST Framework",
    "PostgreSQL",
    "MySQL",
    "Redis",
    "Celery",
    "PaddleOCR",
    "Nikhil Chandurkar"
  ],
  authors: [{ name: profile.displayName }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" }
    ]
  },
  openGraph: {
    title: `${profile.displayName} — ${profile.role}`,
    description: profile.subheadline,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.displayName} — ${profile.role}`,
    description: profile.subheadline
  }
};

// Reads shared ?theme= URL parameter, localStorage preference, or opens in Midnight Cosmos
const THEME_BOOTSTRAP_SCRIPT = `
(function() {
  try {
    var allowed = ['morning','day','evening','night','amber','emerald','matcha','coral','violet','forest'];
    var urlTheme = new URLSearchParams(window.location.search).get('theme');
    var pref = localStorage.getItem('gel-portfolio-theme-pref');
    var band = (urlTheme && allowed.indexOf(urlTheme) !== -1) ? urlTheme : pref;
    if (!band) {
      band = 'night';
    } else if (band === 'auto' || allowed.indexOf(band) === -1) {
      var h = new Date().getHours();
      band = (h >= 5 && h <= 10) ? 'morning'
        : (h >= 11 && h <= 16) ? 'day'
        : (h >= 17 && h <= 20) ? 'evening'
        : 'night';
    }
    document.documentElement.dataset.theme = band;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <AtmosphereProvider>
          <ShaderBackdrop />
          <ThreeScrollStage />
          <WeatherLayer />
          <CursorSpotlight />
          <ScrollGelCompanion />
          <AtmosphereDock />
          <CommandPalette />
          <div className="site-content-layer">
            <Header />
            <main id="main-content">{children}</main>
            <Footer />
          </div>
        </AtmosphereProvider>
      </body>
    </html>
  );
}
