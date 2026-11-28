import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const { theme } = useTheme();
  const [progress, setProgress] = useState(prefersReducedMotion ? 100 : 0);
  const [done, setDone] = useState(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 380;
    let raf = 0;
    let timer = 0;

    const frame = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(frame);
      } else {
        timer = window.setTimeout(() => {
          setDone(true);
          onComplete();
        }, 60);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [onComplete, prefersReducedMotion]);

  const isLight = theme === 'light';

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="finest-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.35, ease: 'easeOut' },
          }}
          className={`pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 ${
            isLight ? 'bg-[#f6f5f1] text-[#111214]' : 'bg-[#080808] text-white'
          }`}
        >
          <div className="relative flex flex-col items-center text-center">
            <span className="font-display text-3xl font-semibold tracking-[0.32em] text-metallic sm:text-4xl">
              FINEST
            </span>
            <p className="mt-1 font-mono text-[10px] tracking-[0.42em] text-zinc-500">
              MOTOR TRADING
            </p>

            <div
              className={`mt-6 h-[1px] w-48 overflow-hidden ${
                isLight ? 'bg-black/10' : 'bg-white/10'
              }`}
            >
              <div
                className="h-full bg-gradient-to-r from-[#8C6E3B] via-[#E5CFA3] to-[#C9A86A]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
