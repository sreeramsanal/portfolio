import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Public_Sans } from "next/font/google";
import { PROFILE } from "@/data/profile";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-public-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#181715",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.siteUrl),
  title: `${PROFILE.fullName} — React Native, React & AI Engineering`,
  description:
    "Personal portfolio of Sreeram S — software engineer specializing in React Native, React, TypeScript, OTT & product platforms, and applied AI engineering.",
  keywords: [
    "Sreeram S",
    "React Native Developer",
    "React Developer",
    "TypeScript",
    "AI Engineering",
    "RAG",
    "TalentFit AI",
    "Software Engineer Portfolio",
  ],
  authors: [{ name: PROFILE.fullName }],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: `${PROFILE.fullName} — Building digital experiences. Engineering intelligent products.`,
    description:
      "React Native & React Developer | TypeScript | AI Engineering. Explore professional work, TalentFit AI, personal apps, and RAG architecture experiments.",
    type: "website",
    url: PROFILE.siteUrl,
    siteName: PROFILE.fullName,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.fullName} — React Native, React & AI Engineering`,
    description:
      "Software engineer building cross-platform mobile and web products, exploring applied AI and RAG systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${publicSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-void text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-void"
        >
          Skip to main content
        </a>
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
