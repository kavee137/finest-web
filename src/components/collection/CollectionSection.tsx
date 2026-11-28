import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { DEMO_VEHICLES, VEHICLE_CATEGORIES } from '../../data/demoVehicles';
import type { Vehicle, VehicleCategory } from '../../types/vehicle';
import { VehicleCard } from './VehicleCard';

interface CollectionSectionProps {
  onSelectVehicle: (vehicle: Vehicle) => void;
}

export function CollectionSection({ onSelectVehicle }: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<VehicleCategory>('All Vehicles');

  const filteredVehicles = useMemo(() => {
    if (activeCategory === 'All Vehicles') return DEMO_VEHICLES;
    return DEMO_VEHICLES.filter(
      (vehicle) =>
        vehicle.category === activeCategory ||
        vehicle.secondaryCategories?.includes(activeCategory),
    );
  }, [activeCategory]);

  return (
    <section
      id="collection"
      className="relative border-t border-black/10 bg-[#f6f5f1] py-24 lg:py-32 dark:border-white/10 dark:bg-[#080808]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#9A7437] dark:bg-[#C9A86A]" />
              <span className="font-mono text-[11px] tracking-[0.3em] text-[#9A7437] uppercase dark:text-[#C9A86A]">
                Showroom Inventory
              </span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#111214] uppercase sm:text-5xl lg:text-6xl dark:text-white">
              THE <span className="text-metallic">COLLECTION.</span>
            </h2>
          </div>

          <div className="max-w-md space-y-2">
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Explore our curated showroom lineup of luxury SUVs, executive sedans, and high-performance sports cars in Sri Lanka.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Vehicle Categories"
          className="mt-12 flex flex-wrap items-center gap-2 border-b border-black/10 pb-6 dark:border-white/10"
        >
          {VEHICLE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.18em] uppercase transition-colors duration-200 ${
                  isActive
                    ? 'text-[#080808]'
                    : 'text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="collection-category-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E5CFA3] to-[#C9A86A]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Vehicle Cards Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredVehicles.map((vehicle, index) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                index={index}
                onSelect={onSelectVehicle}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
