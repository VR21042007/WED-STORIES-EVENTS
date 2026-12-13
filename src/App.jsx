import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import IntroLoader from './components/IntroLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBand from './components/TrustBand';
import Services from './components/Services';
import Stories from './components/Stories';
import DateBand from './components/DateBand';
import WhyChooseUs from './components/WhyChooseUs';
import Enquiry from './components/Enquiry';
import Faq from './components/Faq';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import MobileBar from './components/MobileBar';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const handleIntroComplete = useCallback(() => setIntroDone(true), []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF7F2] text-[#1D1B1A]">
      <AnimatePresence mode="wait">
        {!introDone && <IntroLoader onComplete={handleIntroComplete} />}
      </AnimatePresence>

      <Navbar ready={introDone} />
      <main>
        <Hero ready={introDone} />
        <TrustBand />
        <Stories />
        <Services />
        <DateBand />
        <WhyChooseUs />
        <Enquiry />
        <Faq />
      </main>
      <Footer />
      <FloatingWhatsApp visible={introDone} />
      <MobileBar visible={introDone} />
    </div>
  );
}
