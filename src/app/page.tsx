import Header from '../components/layout/Header';
import HeroSection from '../components/ui/HeroSection';
import FeaturesSection from '../components/ui/FeaturesSection';
import CTASection from '../components/ui/CTASection';
import FAQSection from '../components/ui/FAQSection';
import Footer from '../components/layout/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f8f8f6]">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <CTASection />
      <FAQSection />
      <Footer />
    </div>
  );
}