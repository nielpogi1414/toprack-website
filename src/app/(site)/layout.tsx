import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollProgress } from "@/components/scroll-effects";

export const metadata: Metadata = {
  metadataBase: new URL("https://toprack.com.ph"),
  title: {
    default: "TOP RACK | Allied Marketing Services",
    template: "%s | TOP RACK",
  },
  description:
    "TOP RACK Allied Marketing Services provides merchandising, below-the-line marketing and retail support services.",
  openGraph: {
    type: "website",
    locale: "en_PH",
    siteName: "TOP RACK Allied Marketing Services",
    title: "TOP RACK | Allied Marketing Services",
    description:
      "Merchandising, below-the-line marketing and retail support services from TOP RACK Allied Marketing Services.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <ScrollProgress />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
