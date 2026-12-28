import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import "./portfolio.css";
import { profile } from "@/content/profile";
import { AtmosphereProvider } from "@/components/AtmosphereProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { UnderwaterBackdrop } from "@/components/UnderwaterBackdrop";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const geistDisplay = Geist({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap"
});

const frauncesSerif = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600"],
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

// Reads shared ?theme= URL parameter, localStorage preference, migrates legacy theme IDs, or defaults to Deep Marine (abyssal)
const THEME_BOOTSTRAP_SCRIPT = `
(function() {
  try {
    var allowed = ['abyssal','swiss-grid','night-transit','newsprint','ultramarine','industrial','bauhaus','soft-studio','copper','monospace-doc','mountain-lodge'];
    var legacyDark = ['night','forest','graphite','blueprint','dusk','deepsea','obsidian','nordic','oxblood'];
    var legacyLight = ['morning','day','evening','amber','emerald','matcha','coral','violet','sandstone','ink','paper'];
    function resolveBand(v) {
      if (!v) return null;
      if (v === 'auto' || v === 'system') {
        var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        return dark ? 'night-transit' : 'swiss-grid';
      }
      if (allowed.indexOf(v) !== -1) return v;
      if (legacyDark.indexOf(v) !== -1) return 'night-transit';
      if (legacyLight.indexOf(v) !== -1) return 'swiss-grid';
      return null;
    }
    var urlTheme = resolveBand(new URLSearchParams(window.location.search).get('theme'));
    var pref = resolveBand(localStorage.getItem('gel-portfolio-theme-pref'));
    document.documentElement.dataset.theme = urlTheme || pref || 'abyssal';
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
      className={`${geistSans.variable} ${geistDisplay.variable} ${geistMono.variable} ${frauncesSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }} />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <AtmosphereProvider>
          <UnderwaterBackdrop />
          <ScrollProgressBar />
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
