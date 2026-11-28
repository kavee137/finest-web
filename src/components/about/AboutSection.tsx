import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { dealershipConfig } from '../../config/dealership';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ICONS = [Sparkles, UserCheck, ShieldCheck];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal-text', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.fromTo(
        '.about-clip-image',
        { clipPath: 'inset(6% 0% 6% 0%)', opacity: 0 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-clip-image',
            start: 'top 82%',
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const { aboutContent } = dealershipConfig;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-t border-black/10 bg-[#eceae4] py-24 lg:py-32 dark:border-white/10 dark:bg-[#111111]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <div className="about-reveal-text flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#9A7437] dark:bg-[#C9A86A]" />
              <span className="font-mono text-[11px] tracking-[0.3em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
                {aboutContent.eyebrow}
              </span>
            </div>

            <h2 className="about-reveal-text mt-5 font-display text-4xl leading-[0.98] font-bold tracking-tight text-[#111214] uppercase sm:text-5xl lg:text-6xl dark:text-white">
              {aboutContent.headline}
            </h2>

            <p className="about-reveal-text mt-7 text-base leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300">
              {aboutContent.leadParagraph}
            </p>

            <p className="about-reveal-text mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {aboutContent.secondaryParagraph}
            </p>

            {/* Pillars */}
            <div className="mt-10 space-y-5 border-t border-black/10 pt-8 dark:border-white/10">
              {aboutContent.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="about-reveal-text flex items-start gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#9A7437]/35 bg-white text-[#9A7437] dark:border-[#C9A86A]/35 dark:bg-[#080808] dark:text-[#E5CFA3]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold tracking-wide text-[#111214] dark:text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Editorial Showroom Imagery Column */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="about-clip-image overflow-hidden rounded-3xl border border-black/10 bg-[#080808] shadow-[0_30px_80px_rgba(0,0,0,0.22)] dark:border-white/10 dark:shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
                <img
                  src="/images/showroom-philosophy.jpg"
                  alt="Finest Motor Trading supercar showroom interior in Colombo"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full scale-[1.05] object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              </div>

              {/* Floating Editorial Detail Card */}
              <div className="glass-panel mt-6 rounded-2xl p-5 shadow-xl sm:absolute sm:right-6 sm:bottom-6 sm:left-6 sm:mt-0">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.26em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
                      {dealershipConfig.showroom.label}
                    </span>
                    <p className="mt-1 font-display text-lg font-medium text-[#111214] dark:text-white">
                      {dealershipConfig.showroom.addressLine1}
                    </p>
                  </div>
                  <span className="rounded-full border border-black/15 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-zinc-600 uppercase dark:border-white/15 dark:text-zinc-300">
                    Sri Lanka
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
