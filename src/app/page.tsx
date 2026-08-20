import Header from "../components/layout/Header";
import HeroSection from "../components/ui/HeroSection";
import AppShowcaseSection from "../components/ui/AppShowcaseSection";
import FeaturesSection from "../components/ui/FeaturesSection";
import ReviewsSection from "../components/ui/ReviewsSection";
import CTASection from "../components/ui/CTASection";
import FAQSection from "../components/ui/FAQSection";
import Footer from "../components/layout/Footer";
import ScrollQrWidget from "../components/ui/ScrollQrWidget";

export default function Home() {
  return (
    <main className="site-shell">
      <Header />
      <HeroSection />
      <AppShowcaseSection />
      <FeaturesSection />
      <FAQSection />
      <CTASection />
      <ReviewsSection />
      <Footer />
      <ScrollQrWidget />
    </main>
  );
}
