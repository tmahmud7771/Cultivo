import HeroSection from '@/components/HeroSection';
import StatsSection from '@/components/StatsSection';
import FarmingSection from '@/components/FarmingSection';
import ShowcaseSection from '@/components/ShowcaseSection';
import ServicesSection from '@/components/ServicesSection';
import NewsletterSection from '@/components/NewsletterSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <StatsSection />
      <FarmingSection />
      <ShowcaseSection />
      <ServicesSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}
