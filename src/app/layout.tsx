import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Preloader } from "@/components/animations/Preloader";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { Footer } from "@/components/common/Footer";
import { Header } from "@/components/common/Header";
import { ScrollToTop } from "@/components/common/ScrollToTop";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { site } from "@/config/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Pharmaceutical raw materials`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description, url: "/" },
  robots: { index: !site.draft, follow: !site.draft },
};

export const viewport: Viewport = { themeColor: "#0c2843" };

// Runs before first paint, so a saved dark theme never flashes light and the hero never changes height.
// data-film marks visitors who get the scroll film: motion allowed and no data saver.
// data-loading shows the preloader to the same visitors, on every load and refresh.
const firstPaint = `(function(d){try{var t=localStorage.getItem("theme");if(t)d.setAttribute("data-theme",t)}catch(e){}
if(matchMedia("(prefers-reduced-motion: no-preference)").matches&&!(navigator.connection&&navigator.connection.saveData)){d.setAttribute("data-film","");d.setAttribute("data-loading","")}})(document.documentElement)`;

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  ...(!site.draft && { email: site.email }),
  ...(!site.draft && { telephone: site.phone }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" className={archivo.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: firstPaint }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </head>
      <body className="font-sans antialiased">
        <a href="#main" className="btn btn-primary fixed left-4 top-4 z-50 -translate-y-24 focus:translate-y-0">
          Skip to main content
        </a>
        <Preloader />
        <SmoothScroll>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <aside aria-label="Shortcuts">
            <WhatsAppButton />
            <ScrollToTop />
          </aside>
        </SmoothScroll>
      </body>
    </html>
  );
}
