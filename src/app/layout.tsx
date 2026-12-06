import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { ThemeProvider } from "./providers";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { getContent, person } from "@/content/site";

const { profile } = getContent("en");

export const metadata: Metadata = {
  metadataBase: new URL(person.site),
  title: { default: profile.metaTitle, template: `%s · ${person.name}` },
  description: profile.metaDescription,
  authors: [{ name: person.name, url: person.github }],
  keywords: ["Hani El Khalfi", "Backend Engineer", "Fintech", "Payments API", "Node.js", "Fastify", "PostgreSQL", "Casablanca", "Morocco"],
  icons: { icon: "/images/avatar.jpg", apple: "/images/avatar.jpg" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

// Structured data so search engines know this is Hani's personal page.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: "Backend Engineer",
  url: person.site,
  image: `${person.site}${person.photo}`,
  email: `mailto:${person.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Casablanca", addressCountry: "MA" },
  worksFor: { "@type": "Organization", name: "Woliz" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Faculty of Sciences and Techniques, Fez" },
  knowsAbout: ["Payments APIs", "Fintech", "Node.js", "Fastify", "PostgreSQL", "Vue.js", "Machine Learning", "Speech Recognition"],
  sameAs: [person.github, person.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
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
