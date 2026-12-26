import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import "./globals.css";
import "./signal.css";

export const metadata: Metadata = {
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
  metadataBase: new URL(site.url),
  title: `${site.name} — ${site.role}`,
  description: `${site.name} (Mad) builds modern web applications, business websites, dashboards, APIs, and digital products in Morocco.`,
  alternates: { canonical: site.url },
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.intro,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Mad — Mohamed El Kacemi" }]
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.role}`, description: site.intro, images: ["/og.png"] },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
    "@context": "https://schema.org", "@type": "ProfilePage", url: site.url,
    name: site.name + " — " + site.role,
    mainEntity: { "@type": "Person", name: site.name, alternateName: site.brand,
      url: site.url, jobTitle: site.role, email: site.email,
      address: { "@type": "PostalAddress", addressCountry: "MA" },
      sameAs: site.socials.map(s => s.href), knowsAbout: site.signalWords }
  }).replace(/</g, "\\u003c") }} />{children}</body></html>;
}
