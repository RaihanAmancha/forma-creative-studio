import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { CapabilitiesDeckSection } from './components/sections/CapabilitiesDeckSection';
import { FinalCtaSection } from './components/sections/FinalCtaSection';
import { HeroSection } from './components/sections/HeroSection';
import { ManifestoSection } from './components/sections/ManifestoSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { StatsMarqueeSection } from './components/sections/StatsMarqueeSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { WorkShowcaseSection } from './components/sections/WorkShowcaseSection';

export function App() {
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState('');

  const openContact = useCallback((topic = '') => {
    setContactTopic(typeof topic === 'string' ? topic : '');
    setContactModalOpen(true);
  }, []);

  const closeContact = useCallback(() => {
    setContactModalOpen(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-bone text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-obsidian focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Skip to main content
        </a>

        <Navbar onOpenContact={openContact} />

        <main id="main-content">
          <HeroSection onOpenContact={openContact} />
          <ManifestoSection />
          <ServicesSection onOpenContact={openContact} />
          <WorkShowcaseSection onOpenContact={openContact} />
          <StatsMarqueeSection />
          <TestimonialsSection />
          <CapabilitiesDeckSection />
          <FinalCtaSection onOpenContact={openContact} />
        </main>

        <Footer onOpenContact={openContact} />

        <ContactModal
          isOpen={contactModalOpen}
          onClose={closeContact}
          defaultTopic={contactTopic}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
