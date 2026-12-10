import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Tamil, Sora } from "next/font/google";
import { site } from "@/lib/data";
import { MobileDock } from "@/components/client";
import { Navbar } from "@/components/Navbar";
import { PromoPopup } from "@/components/PromoPopup";
import { Footer } from "@/components/Sections";
import "./globals.css";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["500", "600", "700", "800"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const tamil = Noto_Sans_Tamil({ variable: "--font-tamil", subsets: ["tamil"], weight: ["400", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.karthiplayzone.in"),
  title: "KarthiPlayZone — PS5 Gaming Lounge in Karaikal | Book a Slot",
  description:
    "Book PS5, PS4, PS3 and PS2 gaming stations by the hour in Karaikal. 460+ games, GTA VI streak offers, WWE & FIFA tournaments, birthday parties. Since 2003.",
  openGraph: { title: "KarthiPlayZone — Feel the Game", description: "PS5 gaming lounge in Karaikal. Book online in seconds.", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0a0a0b", width: "device-width", initialScale: 1, viewportFit: "cover" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EntertainmentBusiness",
  name: site.name,
  foundingDate: "2003-07-06",
  telephone: site.phones[0],
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: "2nd Floor, 8/9, Bharathiyar Rd", addressLocality: "Karaikal", addressRegion: "Puducherry", postalCode: "609602", addressCountry: "IN" },
  geo: { "@type": "GeoCoordinates", latitude: 10.9254, longitude: 79.838 },
  openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "23:00" }],
  priceRange: "₹100–₹200 per hour",
  sameAs: [site.facebook, site.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-lang="en" className={`${sora.variable} ${inter.variable} ${tamil.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var l=localStorage.getItem('kpz-lang');if(l==='ta'){document.documentElement.dataset.lang='ta';document.documentElement.lang='ta'}}catch(e){}`,
          }}
        />
        {/* without JavaScript, scroll-reveal content must still be visible */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}.mobile-sheet{display:none}`}</style>
        </noscript>
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        {children}
        <Footer />
        <MobileDock />
        <PromoPopup />
      </body>
    </html>
  );
}
