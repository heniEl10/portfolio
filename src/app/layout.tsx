import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { ThemeProvider } from "./providers";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { profile } from "@/content/site";

const description =
  "Backend engineer building payment and fintech APIs: bill payments, mobile top-ups, ledgers and reconciliation. Node.js, Fastify, PostgreSQL.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: { default: `${profile.name} · Backend Engineer`, template: `%s · ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: profile.github }],
  keywords: ["Hani El Khalfi", "Backend Engineer", "Fintech", "Payments API", "Node.js", "Fastify", "PostgreSQL", "Casablanca"],
  icons: { icon: "/images/avatar.jpg", apple: "/images/avatar.jpg" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: profile.name,
    title: `${profile.name} · Backend Engineer`,
    description,
    images: [{ url: "/images/IMG_4054.jpg", alt: profile.name }],
  },
  twitter: { card: "summary_large_image", title: `${profile.name} · Backend Engineer`, description },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
