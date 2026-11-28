import { ArrowUp } from 'lucide-react';
import { dealershipConfig } from '../../config/dealership';
import { FinestLogo } from '../ui/FinestLogo';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative border-t border-black/10 bg-[#f6f5f1] pt-16 pb-10 dark:border-white/10 dark:bg-[#080808]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 border-b border-black/10 pb-12 md:grid-cols-12 dark:border-white/10">
          <div className="md:col-span-5">
            <FinestLogo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {dealershipConfig.aboutContent.placeholderDisclaimer}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] tracking-[0.24em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              {[
                { label: 'Home', id: 'hero' },
                { label: 'Our Collection', id: 'collection' },
                { label: 'About Us', id: 'about' },
                { label: 'Experience', id: 'experience' },
                { label: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="transition-colors hover:text-black dark:hover:text-white"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] tracking-[0.24em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
              Showroom & Concierge
            </h3>
            <div className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <p className="font-medium text-zinc-900 dark:text-zinc-200">
                {dealershipConfig.showroom.label}
              </p>
              <p>{dealershipConfig.showroom.addressLine1}</p>
              <p>{dealershipConfig.showroom.hours}</p>
              <p className="pt-2 font-mono text-xs text-zinc-500">
                {dealershipConfig.contact.email}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-zinc-600 dark:text-zinc-500">
            © {CURRENT_YEAR} {dealershipConfig.brandName}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 font-mono text-[11px] tracking-[0.2em] text-zinc-700 uppercase transition-colors hover:border-[#9A7437] hover:text-black dark:border-white/15 dark:text-zinc-300 dark:hover:border-[#C9A86A]/60 dark:hover:text-white"
          >
            <span>Back To Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#9A7437] dark:text-[#C9A86A]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
