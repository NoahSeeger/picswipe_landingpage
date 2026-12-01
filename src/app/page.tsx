import Header from "../components/layout/Header";
import HeroSection from "../components/ui/HeroSection";
import AppShowcaseSection from "../components/ui/AppShowcaseSection";
import FeaturesSection from "../components/ui/FeaturesSection";
import ReviewsSection from "../components/ui/ReviewsSection";
import CTASection from "../components/ui/CTASection";
import FAQSection from "../components/ui/FAQSection";
import Footer from "../components/layout/Footer";
import ScrollQrWidget from "../components/ui/ScrollQrWidget";
import GuidesSection from "../components/ui/GuidesSection";
import { appStoreId, appStoreUrl, siteUrl } from "../lib/site";

export default function Home() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    "@id": `${siteUrl}/#app`,
    name: "PicSwipe",
    alternateName: "PicSwipe by Noah Seeger",
    description: "PicSwipe is an iPhone and iPad app for manually cleaning up and organising your photo library with a swipe workflow.",
    url: siteUrl,
    installUrl: appStoreUrl,
    sameAs: [appStoreUrl],
    identifier: `Apple App Store ID ${appStoreId}`,
    operatingSystem: "iOS, iPadOS",
    applicationCategory: "UtilitiesApplication",
    applicationSubCategory: "Photo management",
    image: `${siteUrl}/logo.png`,
    author: { "@type": "Person", name: "Noah Seeger", url: "https://noahseeger.de" },
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", availability: "https://schema.org/InStock", url: appStoreUrl },
  };
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "PicSwipe",
    url: siteUrl,
    publisher: { "@type": "Organization", name: "PicSwipe", url: siteUrl },
  };

  return (
    <main className="site-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([softwareSchema, websiteSchema]) }} />
      <Header />
      <HeroSection />
      <AppShowcaseSection />
      <FeaturesSection />
      <FAQSection />
      <GuidesSection />
      <CTASection />
      <ReviewsSection />
      <Footer />
      <ScrollQrWidget />
    </main>
  );
}
