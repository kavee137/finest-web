import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { dealershipConfig } from '../../config/dealership';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useTheme } from '../../hooks/useTheme';
import { FinestLogo } from '../ui/FinestLogo';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  isReady?: boolean;
}

const NAV_ITEMS = [
  { label: 'Home', target: 'hero' },
  { label: 'Our Collection', target: 'collection' },
  { label: 'About Us', target: 'about' },
  { label: 'Contact', target: 'contact' },
];

export function Navbar({ onNavigate, isReady = true }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { prefersReducedMotion } = useDeviceCapabilities();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <motion.header
        initial={
          prefersReducedMotion
            ? false
            : { opacity: 0, z: 280, scale: 1.12, y: -16 }
        }
        animate={
          isReady
            ? { opacity: 1, z: 0, scale: 1, y: 0 }
            : { opacity: 0, z: 280, scale: 1.12, y: -16 }
        }
        style={{ transformPerspective: 900 }}
        transition={{ duration: 0.95, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-black/10 bg-[#f6f5f1]/90 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-[#07080d]/90'
            : 'bg-gradient-to-b from-[#f6f5f1]/90 via-[#f6f5f1]/40 to-transparent py-4 dark:from-[#07080d]/85 dark:via-[#07080d]/35 dark:to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* FINEST Brand Mark */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="flex items-center text-left focus-visible:outline-none"
            aria-label="Finest Motor Trading Home"
          >
            <FinestLogo />
          </button>

          {/* Centered Minimalist Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className="group relative py-1 font-mono text-[11px] font-medium tracking-[0.24em] text-zinc-700 uppercase transition-colors hover:text-black dark:text-zinc-300 dark:hover:text-white"
              >
                {item.label}
                <span className="absolute right-0 -bottom-0.5 left-0 h-[1px] origin-left scale-x-0 bg-gradient-to-r from-[#C9A86A] to-[#9A7437] transition-transform duration-200 group-hover:scale-x-100" />
              </button>
            ))}
          </nav>

          {/* Right Actions: Theme Switcher + Chamfered Contact Button */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-black/15 bg-black/[0.04] px-3.5 font-mono text-[10px] font-medium tracking-[0.18em] text-zinc-800 uppercase transition-colors hover:border-[#9A7437] dark:border-white/15 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:border-[#C9A86A]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#E5CFA3]" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#9A7437]" />
                  <span>Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="chamfer-btn border border-[#9A7437]/50 bg-[#9A7437]/10 px-6 py-2.5 font-mono text-[11px] font-medium tracking-[0.22em] text-[#7c5a24] uppercase transition-all duration-200 hover:bg-[#9A7437] hover:text-white dark:border-[#C9A86A]/55 dark:bg-[#C9A86A]/12 dark:text-[#E5CFA3] dark:hover:bg-[#C9A86A] dark:hover:text-[#07080d]"
            >
              Contact
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 md:hidden">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-black/[0.04] text-zinc-800 transition-colors dark:border-white/15 dark:bg-white/5 dark:text-white"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-[#E5CFA3]" />
              ) : (
                <Moon className="h-4 w-4 text-[#9A7437]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-black/[0.04] text-zinc-900 transition-colors dark:border-white/15 dark:bg-white/5 dark:text-white"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#f6f5f1]/98 px-6 pt-28 pb-10 backdrop-blur-lg md:hidden dark:bg-[#07080d]/98"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-6">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleLinkClick(item.target)}
                  className="flex items-baseline justify-between border-b border-black/10 pb-4 text-left dark:border-white/10"
                >
                  <span className="font-display text-3xl font-light tracking-wider text-zinc-900 dark:text-white">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-[#9A7437] dark:text-[#C9A86A]">
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </nav>

            <div className="space-y-4 border-t border-black/10 pt-6 dark:border-white/10">
              <p className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase dark:text-zinc-400">
                {dealershipConfig.showroom.label}
              </p>
              <p className="text-sm text-zinc-700 dark:text-zinc-300">
                {dealershipConfig.showroom.addressLine1}
              </p>
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="w-full rounded-full bg-gradient-to-r from-[#E5CFA3] to-[#C9A86A] py-3.5 text-xs font-semibold tracking-[0.2em] text-[#080808] uppercase"
              >
                Schedule Private Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
