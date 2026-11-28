import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { dealershipConfig } from '../../config/dealership';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { MagneticButton } from '../ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceSectionProps {
  onBookViewing: () => void;
}

export function ExperienceSection({ onBookViewing }: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxImgRef = useRef<HTMLImageElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (parallaxImgRef.current) {
        gsap.fromTo(
          parallaxImgRef.current,
          { yPercent: -6, scale: 1.06 },
          {
            yPercent: 6,
            scale: 1.01,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }

      gsap.from('.experience-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 74%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const { experienceContent } = dealershipConfig;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-black/10 bg-[#f6f5f1] py-28 lg:py-36 dark:border-white/10 dark:bg-[#080808]"
    >
      {/* Full-width Parallax Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={parallaxImgRef}
          src="/images/porsche-panamera-turbo.jpg"
          alt="Luxury grand tourer in cinematic motion"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-25 dark:opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f6f5f1] via-[#f6f5f1]/60 to-[#f6f5f1] dark:from-[#080808] dark:via-[#080808]/60 dark:to-[#080808]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#f6f5f1]/95 via-[#f6f5f1]/65 to-[#f6f5f1]/80 dark:from-[#080808]/95 dark:via-[#080808]/55 dark:to-[#080808]/80" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="experience-stagger flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#9A7437] dark:bg-[#C9A86A]" />
              <span className="font-mono text-[11px] tracking-[0.3em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
                {experienceContent.eyebrow}
              </span>
            </div>

            <h2 className="experience-stagger mt-5 font-display text-3xl leading-[1.04] font-bold tracking-tight text-[#111214] uppercase sm:text-5xl lg:text-6xl dark:text-white">
              {experienceContent.headline}
            </h2>

            <p className="experience-stagger mt-6 max-w-xl text-base leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
              {experienceContent.subheadline}
            </p>

            {experienceContent.verifiedMetrics.length > 0 && (
              <div className="experience-stagger mt-10 grid grid-cols-2 gap-6 border-t border-black/15 pt-8 sm:grid-cols-3 dark:border-white/15">
                {experienceContent.verifiedMetrics.map((metric) => (
                  <div key={metric.label}>
                    <span className="font-display text-3xl font-bold text-champagne-gradient">
                      {metric.value}
                    </span>
                    <span className="mt-1 block font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase dark:text-zinc-400">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="experience-stagger mt-10">
              <MagneticButton variant="primary" onClick={onBookViewing}>
                <span>Arrange Private Viewing</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          {/* Cinematic Secondary Detail Frame */}
          <div className="experience-stagger lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl dark:border-white/15 dark:bg-[#111111]">
              <img
                src="/images/supercar-doors.jpg"
                alt="Carbon aerodynamic diffuser and dihedral doors detail"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover object-center"
              />
              <div className="border-t border-black/10 bg-white/95 px-5 py-4 dark:border-white/10 dark:bg-[#0b0b0b]/95">
                <p className="font-mono text-[10px] tracking-[0.26em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
                  Bespoke Presentation
                </p>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                  Private gallery lighting, curated walkarounds, and direct concierge coordination in Colombo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
