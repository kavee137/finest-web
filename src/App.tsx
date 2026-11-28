import { MotionConfig } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/about/AboutSection';
import { CollectionSection } from './components/collection/CollectionSection';
import { ContactSection } from './components/contact/ContactSection';
import { ExperienceSection } from './components/experience/ExperienceSection';
import { HeroSection } from './components/hero/HeroSection';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { Preloader } from './components/ui/Preloader';
import { useDeviceCapabilities } from './hooks/useDeviceCapabilities';
import type { Vehicle } from './types/vehicle';

const VehicleDetailsModal = lazy(() =>
  import('./components/collection/VehicleDetailsModal').then((m) => ({
    default: m.VehicleDetailsModal,
  })),
);

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const lenisRef = useRef<Lenis | null>(null);
  const [preloaded, setPreloaded] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [inquiryVehicleLabel, setInquiryVehicleLabel] = useState('');

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Snappy, low-latency Lenis configuration (no heavy sluggishness)
    const lenis = new Lenis({
      duration: 0.65,
      lerp: 0.16,
      smoothWheel: true,
      wheelMultiplier: 1.15,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedVehicle) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedVehicle]);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(target, { offset: 0 });
      } else {
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [prefersReducedMotion],
  );

  const handleInquireFromModal = useCallback(
    (vehicle: Vehicle) => {
      const label = `${vehicle.year} ${vehicle.brand} ${vehicle.model}`;
      setInquiryVehicleLabel(label);
      setSelectedVehicle(null);
      setTimeout(() => {
        scrollToSection('contact');
      }, 160);
    },
    [scrollToSection],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        {!preloaded && <Preloader onComplete={() => setPreloaded(true)} />}
        <Navbar onNavigate={scrollToSection} isReady={preloaded} />

        <main>
          <HeroSection
            isReady={preloaded}
            onExploreCollection={() => scrollToSection('collection')}
            onDiscoverFinest={() => scrollToSection('about')}
          />

          <CollectionSection onSelectVehicle={setSelectedVehicle} />

          <AboutSection />

          <ExperienceSection
            onBookViewing={() => scrollToSection('contact')}
          />

          <ContactSection selectedVehicleLabel={inquiryVehicleLabel} />
        </main>

        <Footer onNavigate={scrollToSection} />

        <Suspense fallback={null}>
          <VehicleDetailsModal
            vehicle={selectedVehicle}
            onClose={() => setSelectedVehicle(null)}
            onInquire={handleInquireFromModal}
          />
        </Suspense>
      </div>
    </MotionConfig>
  );
}

export default App;
