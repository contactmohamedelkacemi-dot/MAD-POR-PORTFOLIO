import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import ConsoleEgg from "@/components/console-egg";
import "./globals.css";
import "./signal.css";

export const metadata: Metadata = {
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
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: "Mad — Mohamed El Kacemi" }]
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><ConsoleEgg />{children}</body></html>;
}
