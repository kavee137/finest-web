import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Vehicle } from '../../types/vehicle';
import { buildWhatsAppUrl, formatLkr, formatMileage } from '../../utils/formatters';
import { MagneticButton } from '../ui/MagneticButton';

interface VehicleDetailsModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onInquire: (vehicle: Vehicle) => void;
}

function VehicleDetailsContent({
  vehicle,
  onClose,
  onInquire,
}: {
  vehicle: Vehicle;
  onClose: () => void;
  onInquire: (vehicle: Vehicle) => void;
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setActiveImageIndex((prev) => (prev + 1) % vehicle.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveImageIndex(
          (prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [vehicle.images.length, onClose]);

  const specs = [
    { label: 'Model Year', value: String(vehicle.year) },
    { label: 'Mileage', value: formatMileage(vehicle.mileageKm) },
    { label: 'Engine', value: vehicle.specifications.engine },
    { label: 'Power Output', value: vehicle.specifications.horsepower },
    { label: '0–100 km/h', value: vehicle.specifications.acceleration },
    { label: 'Top Speed', value: vehicle.specifications.topSpeed },
    { label: 'Transmission', value: vehicle.transmission },
    { label: 'Drivetrain', value: vehicle.specifications.drivetrain },
    { label: 'Fuel Type', value: vehicle.fuelType },
    { label: 'Exterior', value: vehicle.specifications.exteriorColor },
    { label: 'Interior', value: vehicle.specifications.interiorTrim },
  ];

  return (
    <motion.div
      key={vehicle.id}
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="metallic-border relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-3xl bg-white shadow-[0_40px_120px_rgba(0,0,0,0.45)] dark:bg-[#111111] dark:shadow-[0_40px_120px_rgba(0,0,0,0.85)]"
    >
      {/* Top Sticky Close Bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-black/10 bg-white/95 px-6 py-4 backdrop-blur-sm dark:border-white/10 dark:bg-[#111111]/95">
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-[#9A7437]/40 bg-[#9A7437]/10 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#7c5a24] uppercase dark:border-[#C9A86A]/40 dark:bg-[#C9A86A]/10 dark:text-[#E5CFA3]">
            Demo Showcase
          </span>
          <span className="hidden font-mono text-xs text-zinc-500 sm:inline dark:text-zinc-400">
            {vehicle.year} · {vehicle.brand} {vehicle.model}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close vehicle details"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-black/5 text-zinc-900 transition-colors hover:border-[#9A7437] dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-[#C9A86A]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="grid gap-8 p-6 lg:grid-cols-12 lg:p-10">
        {/* Left: Large Image Gallery */}
        <div className="space-y-4 lg:col-span-7">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-black/10 bg-zinc-100 dark:border-white/10 dark:bg-[#080808]">
            <AnimatePresence mode="wait">
              <motion.img
                key={vehicle.images[activeImageIndex]}
                src={vehicle.images[activeImageIndex]}
                alt={`${vehicle.brand} ${vehicle.model} gallery view ${activeImageIndex + 1}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className={`h-full w-full ${
                  vehicle.images[activeImageIndex].endsWith('.png')
                    ? 'object-contain p-5'
                    : 'object-cover object-center'
                }`}
              />
            </AnimatePresence>

            {vehicle.images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous gallery image"
                  onClick={() =>
                    setActiveImageIndex(
                      (prev) =>
                        (prev - 1 + vehicle.images.length) %
                        vehicle.images.length,
                    )
                  }
                  className="absolute top-1/2 left-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition hover:border-[#C9A86A]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  aria-label="Next gallery image"
                  onClick={() =>
                    setActiveImageIndex(
                      (prev) => (prev + 1) % vehicle.images.length,
                    )
                  }
                  className="absolute top-1/2 right-4 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition hover:border-[#C9A86A]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {vehicle.images.length > 1 && (
            <div className="grid grid-cols-3 gap-3">
              {vehicle.images.map((imgSrc, idx) => {
                const isSelected = idx === activeImageIndex;
                return (
                  <button
                    key={`${imgSrc}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative aspect-[16/10] overflow-hidden rounded-xl border transition-all ${
                      isSelected
                        ? 'border-[#9A7437] ring-2 ring-[#C9A86A]/45 dark:border-[#C9A86A]'
                        : 'border-black/10 opacity-65 hover:opacity-100 dark:border-white/10'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${vehicle.model} thumbnail ${idx + 1}`}
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Details & Actions */}
        <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
          <div>
            <p className="font-mono text-xs tracking-[0.28em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
              {vehicle.brand} · {vehicle.category}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111214] sm:text-4xl dark:text-white">
              {vehicle.model}
            </h2>
            {vehicle.variant && (
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {vehicle.variant}
              </p>
            )}

            <div className="mt-5 rounded-2xl border border-black/10 bg-[#f6f5f1] p-4 dark:border-white/10 dark:bg-[#080808]">
              <span className="font-mono text-[10px] tracking-[0.24em] text-zinc-500 uppercase">
                Showcase Guide Price
              </span>
              <p className="mt-1 font-display text-2xl font-bold text-champagne-gradient sm:text-3xl">
                {formatLkr(vehicle.priceLkr)}
              </p>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {vehicle.description}
            </p>

            {/* Features List */}
            <div className="mt-6">
              <h3 className="font-mono text-[11px] tracking-[0.24em] text-zinc-500 uppercase dark:text-zinc-400">
                Notable Equipment
              </h3>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-1">
                {vehicle.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-xs text-zinc-700 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A7437] dark:text-[#C9A86A]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col gap-3 border-t border-black/10 pt-5 sm:flex-row dark:border-white/10">
            <MagneticButton
              variant="primary"
              className="flex-1"
              onClick={() => onInquire(vehicle)}
            >
              <Send className="h-3.5 w-3.5" />
              <span>Inquire Now</span>
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              className="flex-1"
              href={buildWhatsAppUrl(
                `Hello Finest Motor Trading, I would like to inquire about the ${vehicle.year} ${vehicle.brand} ${vehicle.model} (${formatLkr(vehicle.priceLkr)}) featured on your showcase.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#9A7437] dark:text-[#C9A86A]" />
              <span>WhatsApp</span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Full Specifications Matrix */}
      <div className="border-t border-black/10 bg-[#f6f5f1] px-6 py-8 lg:px-10 dark:border-white/10 dark:bg-[#0b0b0b]">
        <h3 className="font-mono text-[11px] tracking-[0.28em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
          Technical Specifications
        </h3>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {specs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-xl border border-black/8 bg-white p-3.5 dark:border-white/8 dark:bg-[#111111]"
            >
              <span className="block font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                {spec.label}
              </span>
              <span className="mt-1 block text-xs font-medium text-[#111214] sm:text-sm dark:text-white">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function VehicleDetailsModal({
  vehicle,
  onClose,
  onInquire,
}: VehicleDetailsModalProps) {
  return (
    <AnimatePresence>
      {vehicle && (
        <motion.div
          key="vehicle-details-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${vehicle.brand} ${vehicle.model} Specifications`}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
        >
          <VehicleDetailsContent
            key={vehicle.id}
            vehicle={vehicle}
            onClose={onClose}
            onInquire={onInquire}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
