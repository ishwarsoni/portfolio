import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter, JetBrains_Mono, Ma_Shan_Zheng, Noto_Serif_SC, Spectral } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: true,
});

const spectral = Spectral({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  preload: true,
});

const brush = Ma_Shan_Zheng({
  variable: "--font-brush",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: true,
});

const notoSerifSC = Noto_Serif_SC({
  variable: "--font-cjk",
  subsets: ["latin"],
  weight: ["600", "900"],
  display: "swap",
  preload: true,
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Ishwar Soni — AI Engineer Intern | Portfolio",
  description:
    "B.Tech Computer Science student specialising in retrieval-augmented generation, large language model applications, and computer vision. Currently interning at Cosmos Consultant, building AI features for a production product.",
  keywords: [
    "AI Engineer",
    "Applied AI",
    "LLM",
    "LLM Integration",
    "Prompt Engineering",
    "REST APIs",
    "RAG",
    "Machine Learning",
    "ML Engineering",
    "Data Engineering",
    "Computer Vision",
    "Motion Processing",
    "SMPL",
    "SMPL-H",
  ],
  authors: [{ name: "Ishwar Soni" }],
  creator: "Ishwar Soni",
  publisher: "Ishwar Soni",
  metadataBase: new URL("https://ishwarsoni.me"),
  robots: "index, follow",
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://ishwarsoni.me",
    siteName: "Ishwar Soni — AI Engineer Intern | Portfolio",
    title: "Ishwar Soni — AI Engineer Intern | Portfolio",
    description:
      "B.Tech Computer Science student specialising in retrieval-augmented generation, large language model applications, and computer vision. Currently interning at Cosmos Consultant, building AI features for a production product.",
    images: [
      {
        url: "/og-image.png?v=2",
        width: 1200,
        height: 630,
        alt: "Ishwar Soni — AI Engineer Intern",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ishwar Soni — AI Engineer Intern | Portfolio",
    description:
      "B.Tech Computer Science student specialising in retrieval-augmented generation, large language model applications, and computer vision. Currently interning at Cosmos Consultant.",
    images: ["/og-image.png?v=2"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0908",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebas.variable} ${spectral.variable} ${brush.variable} ${notoSerifSC.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" as="image" href="/hero-ink.webp" />
        <link rel="dns-prefetch" href="https://github.com" />
        <link rel="dns-prefetch" href="https://linkedin.com" />
      </head>
      <body className="min-h-screen bg-ink text-bone antialiased">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <main id="main" className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
