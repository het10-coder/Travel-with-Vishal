import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/motion/Preloader';
import { EditorialMarquee } from './components/motion/MotionPrimitives';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { BackToTop } from './components/layout/BackToTop';
import { Hero, TopBookingPreset } from './components/sections/Hero';
import { AboutStats } from './components/sections/AboutStats';
import { FleetShowcase } from './components/sections/FleetShowcase';
import { PricingOverview } from './components/sections/PricingOverview';
import { AirportTransfers } from './components/sections/AirportTransfers';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { OutstationSection } from './components/sections/OutstationSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { Testimonials } from './components/sections/Testimonials';
import { FaqSection } from './components/sections/FaqSection';
import { ContactSection } from './components/sections/ContactSection';
import { WhatsAppModal } from './components/ui/WhatsAppModal';

export function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [preset, setPreset] = useState<TopBookingPreset | null>(null);
  const [waModal, setWaModal] = useState<{ open: boolean; title: string; message: string }>({
    open: false,
    title: '',
    message: '',
  });

  const handleBookVehicle = useCallback((vehicleId: string, extra?: { pickup?: string; destination?: string; notes?: string }) => {
    setPreset({ vehicleId, pickup: extra?.pickup, destination: extra?.destination, notes: extra?.notes, nonce: Date.now() });
  }, []);

  const handleBookAirport = useCallback((vehicleId: string, info: { pickup: string; destination: string; notes: string }) => {
    setPreset({ vehicleId, ...info, tripType: 'One-way', nonce: Date.now() });
  }, []);

  const handleSelectOutstation = useCallback((destinationName: string) => {
    const isCustom = destinationName === 'Any Other Yatra';
    setPreset({
      pickup: 'Silvassa / Vapi',
      destination: isCustom ? '' : destinationName,
      notes: isCustom
        ? 'Custom Yatra Enquiry (please share destination & dates)'
        : `Outstation Trip: ${destinationName}`,
      nonce: Date.now(),
    });
  }, []);

  const handleSelectService = useCallback((serviceTitle: string) => {
    setPreset({ notes: `Service: ${serviceTitle}`, nonce: Date.now() });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#f4f1ea] text-[#112d26]">
        <Preloader onComplete={() => setHeroReady(true)} />
        <ScrollProgress />
        <Navbar />

        <main>
          <Hero ready={heroReady} preset={preset} onShowPreview={(message, title) => setWaModal({ open: true, title, message })} />
          <EditorialMarquee />
          <AboutStats />
          <FleetShowcase onBookVehicle={(id) => handleBookVehicle(id)} />
          <PricingOverview onBookVehicle={handleBookVehicle} />
          <AirportTransfers onBookAirport={handleBookAirport} />
          <WhyChooseUs />
          <OutstationSection onSelectDestination={handleSelectOutstation} />
          <ServicesSection onSelectService={handleSelectService} />
          <Testimonials />
          <FaqSection />
          <ContactSection />
        </main>

        <Footer onSelectVehicle={(id) => handleBookVehicle(id)} />
        <FloatingWhatsApp />
        <BackToTop />

        <WhatsAppModal
          open={waModal.open}
          title={waModal.title}
          message={waModal.message}
          onClose={() => setWaModal((p) => ({ ...p, open: false }))}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
