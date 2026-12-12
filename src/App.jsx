import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import IntroLoader from './components/IntroLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Stories from './components/Stories';
import WhyChooseUs from './components/WhyChooseUs';
import Enquiry from './components/Enquiry';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const handleIntroComplete = useCallback(() => setIntroDone(true), []);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1D1B1A]">
      <AnimatePresence mode="wait">
        {!introDone && <IntroLoader onComplete={handleIntroComplete} />}
      </AnimatePresence>

      <Navbar ready={introDone} />
      <main>
        <Hero ready={introDone} />
        <Services />
        <Stories />
        <WhyChooseUs />
        <Enquiry />
      </main>
      <Footer />
      <FloatingWhatsApp visible={introDone} />
    </div>
  );
}
