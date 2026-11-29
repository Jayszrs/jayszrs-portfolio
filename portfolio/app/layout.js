import localFont from "next/font/local";
import DeferredLanguageSwitcher from "@/frontend/components/DeferredLanguageSwitcher";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL as siteUrl, HOME_TITLE, HOME_DESCRIPTION, pageMetadata } from '@/frontend/lib/site-metadata';
import { SITE_THEME_COLORS, SITE_THEME_KEY } from "@/frontend/lib/site-theme";
import "./globals.css";

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION || "W6pK9aCg_aupJMDlP49RhpLpzgAU0oRG5PWw6V13KKE";
const siteName = "Jay Szrs Portfolio";
const personName = "Jaelani Surya Saputra";
const siteDescription = HOME_DESCRIPTION;

const atmosphereGlyphs = {
  monitor: "M3 5h18v12H3z M8 21h8 M12 17v4",
  code: "m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 20",
  chat: "M5 4h14a2 2 0 0 1 2 2v10H9l-5 4V6z",
  phone: "M6 3h12v18H6z M11 17h2",
  cube: "m12 2 9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10",
};

const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  weight: "400 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: HOME_TITLE,
    template: "%s | Jay Szrs",
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: personName, url: siteUrl }],
  creator: personName,
  publisher: personName,
  keywords: [
    "Jaelani",
    "Jaelani Surya Saputra",
    "Jay",
    "Jay Szrs",
    "jayszrs",
    "portfolio Jaelani",
    "portfolio Jay Szrs",
    "IT Infrastructure",
    "Web Developer",
    "pengembang web",
    "jasa pembuatan website",
    "jasa IT network",
    "jasa IT support",
    "IT Jakarta",
    "Web Developer Bekasi",
    "AI Engineer",
    "Software Engineer",
  ],
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Jaelani Surya Saputra | Jay Szrs Portfolio",
    description: siteDescription,
    siteName,
    locale: "id_ID",
    images: [
      {
        url: "/favicon-512.png",
        width: 512,
        height: 512,
        alt: "Logo Jay Szrs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jaelani Surya Saputra | Jay Szrs Portfolio",
    description: siteDescription,
    images: ["/favicon-512.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  verification: {
    google: googleVerification,
  },
  ...pageMetadata('/', { title: HOME_TITLE, description: siteDescription }),
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" data-theme="dark" className={jakarta.variable} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content={SITE_THEME_COLORS.dark} />
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem(${JSON.stringify(SITE_THEME_KEY)})==='light'){document.documentElement.dataset.theme='light';document.querySelector('meta[name="theme-color"]').content=${JSON.stringify(SITE_THEME_COLORS.light)};}}catch{}` }} />
      </head>
      <body className="bg-paper text-ink font-body antialiased">
        <div className="site-atmosphere" aria-hidden="true">
          {Object.entries(atmosphereGlyphs).map(([shape, path]) => (
            <svg key={shape} className="site-atmosphere-glyph" data-shape={shape} viewBox="0 0 24 24" focusable="false">
              <path d={path} />
            </svg>
          ))}
        </div>
        <DeferredLanguageSwitcher />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
