import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronDown, Play } from 'lucide-react';
import { useState } from 'react';
import { dealershipConfig } from '../../config/dealership';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useTheme } from '../../hooks/useTheme';
import { formatLkr } from '../../utils/formatters';

interface HeroSectionProps {
  onExploreCollection: () => void;
  onDiscoverFinest: () => void;
  isReady?: boolean;
}

interface HeroShowcaseSlide {
  id: string;
  brand: string;
  model: string;
  year: number;
  priceLkr: number;
  image: string;
  sizeAdjust: string;
  tagline: string;
}

const HERO_SLIDES: HeroShowcaseSlide[] = [
  {
    id: 'slide-gtr-nismo',
    brand: 'Nissan',
    model: 'GT-R NISMO',
    year: 2024,
    priceLkr: 158000000,
    image: '/images/hero-gtr-nismo.png',
    sizeAdjust: 'scale-[1.03]',
    tagline: 'Carbon Aero · Track Edition',
  },
  {
    id: 'slide-mclaren',
    brand: 'McLaren',
    model: '570S Coupé',
    year: 2023,
    priceLkr: 175000000,
    image: '/images/hero-mclaren.png',
    sizeAdjust: 'scale-[1.04]',
    tagline: 'Dihedral Carbon Architecture',
  },
  {
    id: 'slide-g63',
    brand: 'Mercedes-AMG',
    model: 'G 63 Night Package',
    year: 2024,
    priceLkr: 142000000,
    image: '/images/hero-g63-cutout.png',
    sizeAdjust: 'scale-[1.08] -translate-y-2',
    tagline: 'Handcrafted V8 Biturbo',
  },
];

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function HeroSection({
  onExploreCollection,
  onDiscoverFinest,
  isReady = true,
}: HeroSectionProps) {
  const { theme } = useTheme();
  const { prefersReducedMotion } = useDeviceCapabilities();
  const [slideIndex, setSlideIndex] = useState(0);

  const activeSlide = HERO_SLIDES[slideIndex];
  const isLight = theme === 'light';
  const shouldAnimate = !prefersReducedMotion;

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#f6f5f1] pt-24 pb-6 dark:bg-[#07080d]"
    >
      {/* Subtle Studio Grid Corners & Spotlight Backdrop */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isLight ? 'studio-grid-light' : 'studio-grid-dark'
        }`}
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 75% at 50% 45%, transparent 20%, black 85%)',
          maskImage:
            'radial-gradient(ellipse 75% 75% at 50% 45%, transparent 20%, black 85%)',
        }}
      />

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isLight
            ? 'bg-[radial-gradient(circle_at_50%_46%,rgba(255,255,255,0.95),rgba(236,234,228,0.65)_55%,transparent_85%)]'
            : 'bg-[radial-gradient(circle_at_50%_46%,rgba(28,36,52,0.55),rgba(7,8,13,0.92)_62%,#07080d_100%)]'
        }`}
      />

      {/* Step 4: Centered Halo Circle Ring */}
      <motion.div
        aria-hidden="true"
        initial={shouldAnimate ? { opacity: 0, z: 360, scale: 1.15 } : false}
        animate={
          isReady
            ? { opacity: 1, z: 0, scale: 1 }
            : { opacity: 0, z: 360, scale: 1.15 }
        }
        style={{ transformPerspective: 900 }}
        transition={{ duration: 1.05, delay: 0.72, ease: EASE_LUXURY }}
        className="pointer-events-none absolute top-[46%] left-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-black/10 will-change-transform sm:h-[470px] sm:w-[470px] lg:h-[550px] lg:w-[550px] dark:border-white/12"
      />

      {/* Main Centered Editorial Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 [perspective:900px] lg:px-10">
        {/* Step 2 & 3: Eyebrow + Monumental Typography */}
        <div className="relative z-10 text-center select-none [transform-style:preserve-3d]">
          <motion.p
            initial={
              shouldAnimate ? { opacity: 0, z: 420, scale: 1.15, y: -20 } : false
            }
            animate={
              isReady
                ? { opacity: 1, z: 0, scale: 1, y: 0 }
                : { opacity: 0, z: 420, scale: 1.15, y: -20 }
            }
            style={{ transformPerspective: 900 }}
            transition={{ duration: 1.0, delay: 0.28, ease: EASE_LUXURY }}
            className="font-mono text-[10px] font-medium tracking-[0.45em] text-[#9A7437] uppercase will-change-transform sm:text-xs dark:text-[#E5CFA3]"
          >
            BEYOND THE
          </motion.p>

          <motion.h1
            initial={shouldAnimate ? { opacity: 0, z: 520, scale: 1.25 } : false}
            animate={
              isReady
                ? { opacity: 1, z: 0, scale: 1 }
                : { opacity: 0, z: 520, scale: 1.25 }
            }
            style={{ transformPerspective: 900 }}
            transition={{ duration: 1.15, delay: 0.5, ease: EASE_LUXURY }}
            className="font-display text-[4.75rem] leading-[0.84] font-extrabold tracking-[0.04em] text-[#111214] uppercase will-change-transform sm:text-[8.5rem] lg:text-[11.25rem] dark:text-white"
          >
            DRIVE
          </motion.h1>
        </div>

        {/* Centerpiece Car + Left/Right Editorial Rails */}
        <div className="relative z-20 -mt-9 flex flex-col items-center [transform-style:preserve-3d] sm:-mt-16 lg:-mt-22">
          {/* Step 7: Left Rail */}
          <motion.div
            initial={
              shouldAnimate ? { opacity: 0, z: 360, scale: 1.12, x: -32 } : false
            }
            animate={
              isReady
                ? { opacity: 1, z: 0, scale: 1, x: 0 }
                : { opacity: 0, z: 360, scale: 1.12, x: -32 }
            }
            style={{ transformPerspective: 900 }}
            transition={{ duration: 0.95, delay: 1.55, ease: EASE_LUXURY }}
            className="pointer-events-auto order-2 mt-6 flex flex-col items-center text-center will-change-transform lg:absolute lg:top-[40%] lg:left-0 lg:z-30 lg:mt-0 lg:items-start lg:text-left"
          >
            <button
              type="button"
              onClick={onExploreCollection}
              aria-label="Explore our collection"
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-black/15 bg-white/85 shadow-md transition-all duration-200 hover:scale-105 hover:border-[#9A7437] dark:border-white/20 dark:bg-white/[0.06] dark:hover:border-[#C9A86A]"
            >
              <Play className="ml-0.5 h-4 w-4 fill-[#9A7437] text-[#9A7437] transition-transform group-hover:scale-110 dark:fill-[#E5CFA3] dark:text-[#E5CFA3]" />
            </button>

            <p className="mt-4 max-w-[210px] font-mono text-[10px] leading-relaxed tracking-[0.14em] text-zinc-600 uppercase dark:text-zinc-300">
              Discover exceptional automobiles. Experience automotive excellence.
            </p>
          </motion.div>

          {/* Step 5: Balanced Centerpiece Car + Turntable */}
          <motion.div
            initial={
              shouldAnimate ? { opacity: 0, z: 540, scale: 1.22, y: 24 } : false
            }
            animate={
              isReady
                ? { opacity: 1, z: 0, scale: 1, y: 0 }
                : { opacity: 0, z: 540, scale: 1.22, y: 24 }
            }
            style={{ transformPerspective: 900 }}
            transition={{ duration: 1.25, delay: 0.95, ease: EASE_LUXURY }}
            className="relative order-1 w-full max-w-[620px] will-change-transform sm:max-w-[760px] lg:max-w-[840px]"
          >
            <div className="relative flex w-full items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={
                    shouldAnimate ? { opacity: 0, z: 120, scale: 1.06 } : false
                  }
                  animate={{ opacity: 1, z: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ transformPerspective: 900 }}
                  transition={{ duration: 0.5, ease: EASE_LUXURY }}
                  className="relative flex w-full justify-center"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[10%] bottom-[5%] left-[10%] h-9 rounded-[100%] bg-black/30 blur-xl sm:h-11 dark:bg-black/75"
                  />
                  <img
                    src={activeSlide.image}
                    alt={`${activeSlide.year} ${activeSlide.brand} ${activeSlide.model}`}
                    decoding="async"
                    className={`relative z-10 h-auto max-h-[300px] w-full origin-bottom object-contain drop-shadow-[0_20px_32px_rgba(0,0,0,0.32)] sm:max-h-[390px] lg:max-h-[465px] dark:drop-shadow-[0_24px_40px_rgba(0,0,0,0.75)] ${activeSlide.sizeAdjust}`}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Step 6: Elliptical Showroom Turntable Ring */}
            <motion.div
              initial={
                shouldAnimate ? { opacity: 0, z: 340, scale: 1.12, y: 18 } : false
              }
              animate={
                isReady
                  ? { opacity: 1, z: 0, scale: 1, y: 0 }
                  : { opacity: 0, z: 340, scale: 1.12, y: 18 }
              }
              style={{ transformPerspective: 900 }}
              transition={{ duration: 0.95, delay: 1.32, ease: EASE_LUXURY }}
              className="relative z-20 -mt-6 flex flex-col items-center will-change-transform sm:-mt-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none h-13 w-[94%] rounded-[100%] border border-black/15 sm:h-17 dark:border-white/22"
              />

              {/* Interactive Turntable Switcher Pill */}
              <div className="-mt-6 flex items-center gap-4 rounded-full border border-black/15 bg-[#f6f5f1]/95 px-5 py-2 shadow-sm backdrop-blur-sm sm:-mt-8 dark:border-white/20 dark:bg-[#07080d]/95">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous showcase vehicle"
                  className="p-1 text-zinc-600 transition-colors hover:text-[#9A7437] dark:text-zinc-400 dark:hover:text-[#E5CFA3]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <div className="text-center">
                  <span className="block font-mono text-[10px] tracking-[0.26em] text-[#111214] uppercase dark:text-white">
                    {activeSlide.brand} {activeSlide.model}
                  </span>
                  <span className="block font-mono text-[9px] tracking-[0.2em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
                    {activeSlide.year} · {formatLkr(activeSlide.priceLkr)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next showcase vehicle"
                  className="p-1 text-zinc-600 transition-colors hover:text-[#9A7437] dark:text-zinc-400 dark:hover:text-[#E5CFA3]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>

          {/* Step 8: Right Rail */}
          <motion.div
            initial={
              shouldAnimate ? { opacity: 0, z: 360, scale: 1.12, x: 32 } : false
            }
            animate={
              isReady
                ? { opacity: 1, z: 0, scale: 1, x: 0 }
                : { opacity: 0, z: 360, scale: 1.12, x: 32 }
            }
            style={{ transformPerspective: 900 }}
            transition={{ duration: 0.95, delay: 1.75, ease: EASE_LUXURY }}
            className="pointer-events-auto order-3 mt-6 flex flex-col items-center text-center will-change-transform lg:absolute lg:top-[38%] lg:right-0 lg:z-30 lg:mt-0 lg:items-end lg:text-right"
          >
            <div className="space-y-1.5">
              <p className="font-mono text-[10px] tracking-[0.24em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
                {activeSlide.tagline}
              </p>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                {dealershipConfig.showroom.label}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-1.5 lg:justify-end">
                <button
                  type="button"
                  onClick={onExploreCollection}
                  className="border-b border-[#9A7437] pb-0.5 font-mono text-[10px] font-medium tracking-[0.2em] text-[#111214] uppercase transition-colors hover:text-[#9A7437] dark:border-[#C9A86A] dark:text-white dark:hover:text-[#E5CFA3]"
                >
                  Explore Collection
                </button>
                <button
                  type="button"
                  onClick={onDiscoverFinest}
                  className="border-b border-black/20 pb-0.5 font-mono text-[10px] tracking-[0.2em] text-zinc-600 uppercase transition-colors hover:border-[#9A7437] hover:text-black dark:border-white/25 dark:text-zinc-400 dark:hover:border-[#C9A86A] dark:hover:text-white"
                >
                  Discover Finest
                </button>
              </div>
            </div>

            <div className="mt-8 hidden items-baseline gap-1 font-display lg:flex">
              <span className="text-4xl font-light text-[#111214] dark:text-white">
                {slideIndex + 1}
              </span>
              <span className="text-sm text-zinc-500">
                /{HERO_SLIDES.length}
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Step 9: Bottom Edge: Socials + Scroll Indicator */}
      <motion.div
        initial={
          shouldAnimate ? { opacity: 0, z: 260, scale: 1.08, y: 20 } : false
        }
        animate={
          isReady
            ? { opacity: 1, z: 0, scale: 1, y: 0 }
            : { opacity: 0, z: 260, scale: 1.08, y: 20 }
        }
        style={{ transformPerspective: 900 }}
        transition={{ duration: 0.95, delay: 1.95, ease: EASE_LUXURY }}
        className="relative z-20 mx-auto mt-4 flex w-full max-w-7xl items-end justify-between border-t border-black/10 px-6 pt-4 will-change-transform lg:px-10 dark:border-white/10"
      >
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] tracking-[0.26em] text-zinc-500 uppercase">
            Follow Us:
          </span>
          <div className="flex items-center gap-3">
            {dealershipConfig.socials.map((soc) => {
              const isExternal = soc.href.startsWith('http');
              return (
                <a
                  key={soc.label}
                  href={soc.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="font-mono text-[10px] tracking-[0.16em] text-zinc-600 uppercase transition-colors hover:text-[#9A7437] dark:text-zinc-400 dark:hover:text-[#E5CFA3]"
                >
                  {soc.label}
                </a>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onExploreCollection}
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label="Scroll to vehicle collection"
        >
          <span className="font-mono text-[10px] tracking-[0.24em] text-zinc-600 uppercase transition-colors group-hover:text-[#9A7437] dark:text-zinc-400 dark:group-hover:text-[#E5CFA3]">
            01 / 04 · Collection
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-black/15 transition-colors group-hover:border-[#9A7437] dark:border-white/20 dark:group-hover:border-[#C9A86A]">
            <ChevronDown className="h-3.5 w-3.5 text-[#9A7437] dark:text-[#C9A86A]" />
          </span>
        </button>
      </motion.div>
    </section>
  );
}
