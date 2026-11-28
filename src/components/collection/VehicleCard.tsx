import { motion } from 'framer-motion';
import { ArrowUpRight, Fuel, Gauge, Settings2 } from 'lucide-react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import type { Vehicle } from '../../types/vehicle';
import { formatLkr, formatMileage } from '../../utils/formatters';

interface VehicleCardProps {
  vehicle: Vehicle;
  index: number;
  onSelect: (vehicle: Vehicle) => void;
}

export function VehicleCard({ vehicle, index, onSelect }: VehicleCardProps) {
  const { prefersReducedMotion } = useDeviceCapabilities();

  return (
    <motion.article
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.28),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group metallic-border relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_18px_50px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-1 dark:bg-[#111216] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
    >
      {/* Image Container */}
      <div
        onClick={() => onSelect(vehicle)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(vehicle);
          }
        }}
        aria-label={`View details for ${vehicle.year} ${vehicle.brand} ${vehicle.model}`}
        className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-[radial-gradient(circle_at_50%_55%,#ffffff,#e8e6df)] dark:bg-[radial-gradient(circle_at_50%_55%,#181c26,#07080d)]"
      >
        <img
          src={vehicle.images[0]}
          alt={`${vehicle.year} ${vehicle.brand} ${vehicle.model}`}
          loading="lazy"
          decoding="async"
          className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-105 ${
            vehicle.images[0].endsWith('.png')
              ? 'object-contain p-4 pt-9'
              : 'object-cover object-center'
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent dark:from-[#111216] dark:via-[#111216]/15 dark:to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/25 bg-black/70 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-zinc-100 uppercase backdrop-blur-sm">
            {vehicle.year}
          </span>
          <span className="rounded-full border border-[#C9A86A]/55 bg-black/75 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#E5CFA3] uppercase backdrop-blur-sm">
            {vehicle.category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="font-mono text-[10px] tracking-[0.26em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
            {vehicle.brand}
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#111214] dark:text-white">
            {vehicle.model}
          </h3>
          {vehicle.variant && (
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              {vehicle.variant}
            </p>
          )}

          {/* Key Specs Strip */}
          <div className="mt-5 grid grid-cols-3 gap-3 border-y border-black/10 py-3.5 dark:border-white/10">
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                <Gauge className="h-3 w-3 text-[#9A7437] dark:text-[#C9A86A]" />
                Mileage
              </span>
              <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                {formatMileage(vehicle.mileageKm)}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                <Settings2 className="h-3 w-3 text-[#9A7437] dark:text-[#C9A86A]" />
                Gearbox
              </span>
              <span className="truncate text-xs font-medium text-zinc-800 dark:text-zinc-200">
                {vehicle.transmission}
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                <Fuel className="h-3 w-3 text-[#9A7437] dark:text-[#C9A86A]" />
                Fuel
              </span>
              <span className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                {vehicle.fuelType}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Price & CTA */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <div>
            <span className="block font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
              Showcase Guide Price
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-metallic sm:text-xl">
              {formatLkr(vehicle.priceLkr)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(vehicle)}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-black/[0.04] px-4 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#111214] uppercase transition-all duration-200 hover:border-[#9A7437] hover:bg-[#9A7437] hover:text-white dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-[#C9A86A] dark:hover:bg-[#C9A86A] dark:hover:text-[#080808]"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
