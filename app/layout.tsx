import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RayzentLabs | AI, Websites, Apps & Digital Products",
  description:
    "RayzentLabs builds AI-powered websites, mobile apps, automation systems and premium digital experiences.",
  metadataBase: new URL("https://rayzentlabs.com"),
  openGraph: {
    title: "RayzentLabs",
    description:
      "AI-powered websites, apps, automation and modern digital experiences.",
    url: "https://rayzentlabs.com",
    siteName: "RayzentLabs",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
