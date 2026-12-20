import { Hero } from '../components/home/Hero';
import { CompanyInfo } from '../components/home/CompanyInfo';
import { ProductsPricing } from '../components/home/ProductsPricing';
import { Operations } from '../components/home/Operations';
import { Community } from '../components/home/Community';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { WhatsAppButton } from '../components/layout/WhatsAppButton';

export default function Home() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <Hero />
      <CompanyInfo />
      <ProductsPricing />
      <Operations />
      <Community />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
