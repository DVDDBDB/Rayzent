import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { company } from "@/data/company";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: "RayzentLabs | AI-Powered Websites, Apps & Digital Solutions",
    template: "%s | RayzentLabs",
  },
  description: company.shortDescription,
  keywords: [
    "AI development company",
    "AI website development",
    "AI app development",
    "UI/UX design",
    "AI automation",
    "custom software development",
    "RayzentLabs",
  ],
  authors: [{ name: company.name, url: company.url }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "RayzentLabs — AI-native digital product studio",
    description: company.shortDescription,
    url: company.url,
    siteName: company.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "RayzentLabs — AI-native digital product studio",
    description: company.shortDescription,
  },
  robots: { index: true, follow: true },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: company.url,
  email: company.email,
  description: company.shortDescription,
  logo: `${company.url}/logo.svg`,
  slogan: company.tagline,
  knowsAbout: [
    "Artificial Intelligence",
    "Web Development",
    "Mobile App Development",
    "UI/UX Design",
    "Workflow Automation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#06070c" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
