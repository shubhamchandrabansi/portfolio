import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { personalInfo } from "@/data/personal";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl = "https://shubhamchandrabansi.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personalInfo.name} — Tech Lead & Technical Product Manager`,
    template: `%s — ${personalInfo.shortName} Chandrabansi`,
  },
  description:
    "Tech Lead and Technical Product Manager building scalable applications, intelligent automation platforms and impactful business systems.",
  keywords: [
    "Shubham Kumar Chandrabansi",
    "Tech Lead",
    "Technical Product Manager",
    "Automation Engineer",
    "Software Architect",
  ],
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${personalInfo.name} — Tech Lead & Technical Product Manager`,
    description: personalInfo.heroDescription,
    siteName: `${personalInfo.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} — Tech Lead & Technical Product Manager`,
    description: personalInfo.heroDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  jobTitle: personalInfo.designation,
  email: personalInfo.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: personalInfo.location,
  },
  url: siteUrl,
  sameAs: personalInfo.socialLinks
    .filter((link) => link.icon !== "email")
    .map((link) => link.url),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-text-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
