import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BackgroundFX } from "@/components/BackgroundFX";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.fullName} | Creative Technologist in Rwanda`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  authors: [{ name: site.fullName, url: site.github }],
  creator: site.fullName,
  publisher: site.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.fullName} | Creative Technologist`,
    description: site.description,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "ADMA PRO — Abizera Dieu Merci Amen, Creative Technologist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.fullName}`,
    description: site.description,
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    // Add your Google Search Console verification code here:
    // google: "your-google-verification-code",
  },
  category: "technology",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.fullName,
    alternateName: [site.name, site.shortName],
    givenName: "Abizera Dieu Merci",
    familyName: "Amen",
    jobTitle: "Creative Technologist",
    description: site.description,
    url: site.url,
    image: `${site.url}/portrait-placeholder.svg`,
    address: {
      "@type": "PostalAddress",
      addressCountry: "RW",
      addressLocality: "Rwanda",
    },
    sameAs: [site.github],
    knowsAbout: [
      "Web Development",
      "Software Development",
      "Graphic Design",
      "Video Editing",
      "Content Creation",
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    alternateName: `${site.name} - ${site.fullName} Portfolio`,
    description: site.description,
    publisher: { "@id": `${site.url}/#person` },
    inLanguage: "en",
  };

  const profilePageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${site.url}/about/#profilepage`,
    url: `${site.url}/about`,
    name: `About ${site.fullName} (${site.name})`,
    mainEntity: { "@id": `${site.url}/#person` },
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <BackgroundFX />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
        />
      </body>
    </html>
  );
}
