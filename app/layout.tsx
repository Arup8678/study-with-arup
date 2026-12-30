import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PWARegister from "@/components/PWARegister";
import AITutorWidget from "@/components/AITutorWidget";
import JsonLd from "@/components/JsonLd";
import { GLOBAL_KEYWORDS, OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2563eb",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Study With RootX | West Bengal Competitive Exam Prep",
    template: "%s",
  },
  description: "Free syllabus, previous year questions, notes and mock tests in Bengali & English for WBPSC IDO, WBP & Kolkata Police Constable, SSC GD, Agniveer Army, WB Panchayat and PSC Miscellaneous exams.",
  keywords: GLOBAL_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: "Study With RootX Team", url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "education",
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  verification: {
    google: "QPmC59486DdFsTDZw3g0GstUJ1U5phBQ-v-rzljXnb0",
  },
  openGraph: {
    title: "Study With RootX | West Bengal Competitive Exam Prep",
    description: "Syllabus, PYQs, notes and free mock tests for WBPSC IDO, WBP Constable, SSC GD, Agniveer Army, WB Panchayat and PSC Miscellaneous exams.",
    siteName: SITE_NAME,
    url: SITE_URL,
    type: "website",
    locale: "en_IN",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
};

const SITE_LD = [
  {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ["StudyWithRootX", "RootX"],
    url: SITE_URL,
    logo: `${SITE_URL}/icon-512.png`,
    founder: { "@type": "Person", name: "Arup Garai" },
    areaServed: { "@type": "State", name: "West Bengal" },
    knowsLanguage: ["en", "bn"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: "StudyWithRootX",
    url: SITE_URL,
    inLanguage: ["en", "bn"],
    publisher: { "@id": `${SITE_URL}/#organization` },
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col font-body">
        <JsonLd data={SITE_LD} />
        <ThemeProvider>
          <PWARegister />
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <AITutorWidget />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
