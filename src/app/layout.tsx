import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { StatusBar } from "@/components/layout/status-bar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { site } from "@/content/site.config";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

/**
 * Root layout: fonts, theme, chrome, and every piece of metadata that is the
 * same on every page.
 *
 * `metadataBase` is what lets child pages use relative OG image paths — without
 * it Next silently emits relative URLs that no social platform will resolve.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seo.title ?? `${site.name} — ${site.role}`,
    // Case studies fill the `%s`, so a shared link always carries the name.
    template: `%s — ${site.name}`,
  },
  description: site.seo.description,
  keywords: site.seo.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F2EC" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0A0C" },
  ],
};

/**
 * Structured data so search engines and AI crawlers can read the profile as
 * facts rather than inferring them from prose. Cheap to add, and the only
 * reliable way to control how a name renders in a knowledge panel.
 */
function PersonJsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    jobTitle: site.role,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: site.location },
    sameAs: site.socials
      .filter((social) => social.href.startsWith("http"))
      .map((social) => social.href),
    knowsAbout: site.seo.keywords,
    worksFor: site.experience[0]
      ? { "@type": "Organization", name: site.experience[0].company }
      : undefined,
    alumniOf: site.education.map((item) => ({
      "@type": "EducationalOrganization",
      name: item.school,
    })),
  };

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD must be raw text; the source is site.config.ts, never user input
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // `suppressHydrationWarning` on <html> is required by next-themes, which
    // sets the theme class before React hydrates. On <body> it absorbs the
    // attributes browser extensions inject (password managers, colour pickers)
    // — those are outside our control and would otherwise log a hydration
    // error on every visit.
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <ThemeProvider>
          {/* The schematic grid sits behind everything, fixed so it does not
              scroll with content — it should read as graph paper the page is
              drawn on, not as a texture attached to it. */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 bg-schematic opacity-[0.45] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_78%)]"
          />

          <a
            href="#main"
            className="sr-only rounded-chip bg-accent px-4 py-2 font-mono text-[12px] text-accent-ink focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60]"
          >
            Skip to content
          </a>

          <Header />

          <main id="main" className="mx-auto max-w-[1400px] px-6">
            {children}
          </main>

          <div className="mx-auto max-w-[1400px] px-6">
            <Footer />
          </div>

          <StatusBar />
        </ThemeProvider>

        <PersonJsonLd />
      </body>
    </html>
  );
}
