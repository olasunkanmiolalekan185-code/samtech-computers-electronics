import { useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderSection } from './components/OrderSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkSection } from './components/WorkSection';
import {
  WHATSAPP_BASE_URL,
  type ServiceOptionValue,
} from './data/samtechData';

export default function App() {
  const [selectedService, setSelectedService] = useState<
    ServiceOptionValue | ''
  >('');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const handleSelectService = (service: ServiceOptionValue) => {
    setSelectedService(service);
    const orderElement = document.getElementById('order');
    if (orderElement) {
      orderElement.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  };

  return (
    <div className="min-h-screen bg-[#080e1b] text-[#eaf2ff]">
      <Navbar />

      <main>
        <HeroSection />
        <ServicesSection onSelectService={handleSelectService} />
        <WorkSection />
        <AboutSection />
        <OrderSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          nameInputRef={nameInputRef}
        />
        <ContactSection />
      </main>

      <Footer />

      <a
        href={WHATSAPP_BASE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Samtech on WhatsApp"
        className="fixed right-4 bottom-4 z-30 inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full bg-[#18b96b] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#149f5c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18b96b]"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp Us</span>
      </a>
    </div>
  );
}
