import { HeroSection } from '@/components/hero-section';
import { ProductCategories } from '@/components/product-categories';
import { ServicesSection } from '@/components/services-section';
import { AboutSection } from '@/components/about-section';
import { ContactSection } from '@/components/contact-section';

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-slate-900">
      <HeroSection />
      <ProductCategories />
      <ServicesSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
