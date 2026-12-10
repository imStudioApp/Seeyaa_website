import type { Metadata } from "next";
import { Footer, Header } from "./_components/SiteChrome";
import { ASSET_ROOT, SITE_DESCRIPTION, SITE_NAME, SITE_ROOT } from "./site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: SITE_ROOT,
  title: { default: "Seeyaa — Catch what catches your eye", template: "%s | Seeyaa" },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  icons: { icon: `${ASSET_ROOT}/app-icon.png`, apple: `${ASSET_ROOT}/app-icon.png` },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Seeyaa — Catch what catches your eye",
    description: SITE_DESCRIPTION,
    images: [{ url: new URL("assets/og.jpg", SITE_ROOT), width: 1200, height: 630, alt: "An illustrated eye with everyday objects on the Seeyaa orange background" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
