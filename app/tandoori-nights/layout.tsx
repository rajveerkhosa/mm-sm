import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import { TandooriNav } from "@/components/tandoori/TandooriNav";
import { TandooriFooter } from "@/components/tandoori/TandooriFooter";
import { MobileActionBar } from "@/components/tandoori/MobileActionBar";
import { tandooriConfig as t } from "@/config/tandoori";
import { restaurantSchema, jsonLd } from "@/lib/tandoori-schema";

// Display face for the restaurant only, and used sparingly — page titles and
// the wordmark, nothing smaller. Everything functional stays on Inter, which
// the root layout already loads, so this is the one extra font the redesign
// costs. Two weights only; more would be indiscipline rather than range.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tandoori Nights — Indian Food off I-5 in Buttonwillow, CA",
    template: "%s | Tandoori Nights",
  },
  description:
    "Punjabi and Indian cooking served fresh inside Lerdo Travel Center Sinclair, one minute off Interstate 5 in Buttonwillow. Butter chicken, biryani, tandoori wings and naan from the clay oven. Open daily 11am–9pm.",
  keywords: [
    "Indian food Buttonwillow",
    "Indian restaurant near I-5",
    "Indian food Lerdo Highway",
    "Indian food near Lerdo Travel Center Sinclair",
    "Punjabi food Buttonwillow CA",
    "butter chicken Buttonwillow",
    "tandoori Buttonwillow",
    "Indian restaurant near me I-5",
  ],
  alternates: { canonical: "/tandoori-nights" },
  openGraph: {
    // Next validates against the OG type union; "restaurant.restaurant" is not
    // in it. The Restaurant JSON-LD below is what search engines actually read
    // for this, so "website" here costs nothing.
    type: "website",
    locale: "en_US",
    url: "https://lerdotravelcenter.com/tandoori-nights",
    siteName: t.name,
    title: "Tandoori Nights — Indian Food off I-5 in Buttonwillow, CA",
    description:
      "Butter chicken, biryani and naan straight off the tandoor, one minute from Interstate 5. Open daily 11am–9pm.",
    // Restaurant links get texted around; without this every share preview is
    // a bare grey card. Relative path resolves against the root layout's
    // metadataBase.
    images: [
      {
        url: "/tandoori-nights/images/hero/hero-desktop-1280w.jpg",
        width: 1280,
        height: 714,
        alt: "A spread of Indian dishes at Tandoori Nights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tandoori Nights — Indian Food off I-5",
    description:
      "Punjabi cooking inside Lerdo Travel Center Sinclair, Buttonwillow CA. Open daily 11am–9pm.",
    images: ["/tandoori-nights/images/hero/hero-desktop-1280w.jpg"],
  },
};

export default function TandooriLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className={`${cormorant.variable} tandoor-root bg-tandoor-page text-tandoor-ink antialiased`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(restaurantSchema()) }}
      />
      {/* Without JS the scroll-reveal hidden state would strand every section
          at opacity 0, so reveal it all up front. */}
      <noscript>
        <style>{`.tandoor-root .t-reveal{opacity:1!important;transform:none!important}`}</style>
      </noscript>

      <TandooriNav />
      {/* Bottom padding reserves the mobile action bar's height so it never
          sits on top of the last line of a page. */}
      <main id="main" className="min-h-screen pb-[4.5rem] md:pb-0">
        {children}
      </main>
      <TandooriFooter />
      <MobileActionBar />
    </div>
  );
}
