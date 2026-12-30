import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { EASE_PREMIUM, SectionEyebrow, SectionReveal } from '../motion/MotionPrimitives';

export interface OutstationDestination {
  id: string;
  index: string;
  name: string;
  state: string;
  subtitle: string;
  image: string;
  imagePosition?: string;
}

export const OUTSTATION_DESTINATIONS: OutstationDestination[] = [
  {
    id: 'somnath',
    index: '01',
    name: 'Somnath Mahadev Mandir',
    state: 'Gujarat',
    subtitle: 'Coastal Jyotirlinga pilgrimage with comfortable AC highway travel from Silvassa & Vapi.',
    image: '/images/dest-somnath.jpg',
    imagePosition: '50% 50%',
  },
  {
    id: 'sarangpur',
    index: '02',
    name: 'Sarangpur',
    state: 'Gujarat',
    subtitle: 'Peaceful darshan trip to Shree Kashtabhanjan Dev Hanumanji Mandir for families and groups.',
    image: '/images/dest-salangpur.jpg',
    imagePosition: '50% 50%',
  },
  {
    id: 'ujjain',
    index: '03',
    name: 'Ujjain Mahakaleshwar',
    state: 'Madhya Pradesh',
    subtitle: 'Outstation journey to Mahakaleshwar Jyotirlinga & Mahakal Lok in spacious sedans, MPVs or 17-seater vans.',
    image: '/images/dest-ujjain.jpg',
    imagePosition: '50% 50%',
  },
  {
    id: 'shirdi',
    index: '04',
    name: 'Shirdi',
    state: 'Maharashtra',
    subtitle: 'Direct outstation ride to Shree Sai Baba Samadhi Mandir with doorstep pickup and return options.',
    image: '/images/dest-shirdi.jpg',
    imagePosition: '50% 50%',
  },
  {
    id: 'custom-yatra',
    index: '05',
    name: 'Any Other Yatra',
    state: 'Custom Route',
    subtitle: 'Dwarka, Ambaji, Nashik, Trimbakeshwar, Statue of Unity, or any pilgrimage & family yatra across India.',
    image: '/images/dest-family.jpg',
    imagePosition: '50% 55%',
  },
];

export const OutstationSection: React.FC<{
  onSelectDestination: (destinationName: string) => void;
}> = ({ onSelectDestination }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIdx((prev) => (prev + 1) % OUTSTATION_DESTINATIONS.length);
      }
    }, 4200);
    return () => window.clearInterval(id);
  }, [activeIdx]);

  const current = OUTSTATION_DESTINATIONS[activeIdx];

  const handleBook = (name: string) => {
    onSelectDestination(name);
    const hero = document.getElementById('home');
    if (hero) hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="outstation"
      className="relative overflow-hidden bg-[#0a1d18] py-20 sm:py-28"
    >
      {/* LIVE CHANGING FULL-BLEED OUTSTATION DESTINATION BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img
            key={current.id}
            src={current.image}
            alt={current.name}
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1.12 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.15, ease: 'easeInOut' },
              scale: { duration: 5.2, ease: 'easeOut' },
            }}
            style={{ objectPosition: current.imagePosition ?? '50% 50%' }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#071612]/90 via-[#0a1f19]/55 to-[#071612]/92" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071612]/80 via-transparent to-[#071612]/40" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e2c896]/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e2c896]/60 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row + Live Changing Destination Spotlight */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionReveal>
              <SectionEyebrow light>Outstation Pilgrimage &amp; Tours</SectionEyebrow>
            </SectionReveal>

            <div className="mt-5 min-h-[170px] sm:min-h-[180px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45, ease: EASE_PREMIUM }}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#e2c896]/45 bg-[#0c211c]/85 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#e2c896] backdrop-blur-md">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#d95d39]" />
                    <span>Outstation {current.index} / 05</span>
                    <span className="text-white/40">•</span>
                    <span>{current.state}</span>
                  </div>

                  <h2 className="font-editorial mt-4 text-3xl font-bold leading-tight text-[#fffdf9] drop-shadow-sm sm:text-5xl lg:text-[3.35rem]">
                    {current.name}
                  </h2>

                  <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed text-[#e6ede9] sm:text-base">
                    {current.subtitle}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
            <button
              type="button"
              onClick={() => handleBook(current.name)}
              className="btn-sheen inline-flex items-center gap-2 rounded-2xl bg-[#d95d39] px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-white shadow-[0_18px_38px_-12px_rgba(217,93,57,0.75)] transition hover:bg-[#c54d2b]"
            >
              {current.id === 'custom-yatra' ? 'Plan Your Yatra' : `Book Trip to ${current.name}`}
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#e2c896]/90">
              One-Way &amp; Round-Trip • 4 to 17 Seater AC
            </p>
          </div>
        </div>

        {/* Interactive 5-Destination Selector Cards */}
        <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {OUTSTATION_DESTINATIONS.map((dest, i) => {
            const active = i === activeIdx;
            const isLast = i === OUTSTATION_DESTINATIONS.length - 1;
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`group relative overflow-hidden rounded-2xl border p-4 text-left backdrop-blur-xl transition-all duration-300 ${
                  isLast ? 'sm:col-span-2 lg:col-span-1' : ''
                } ${
                  active
                    ? 'border-[#e2c896] bg-[#0e2a22]/92 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.8)]'
                    : 'border-white/20 bg-[#0b201b]/75 hover:border-[#e2c896]/60 hover:bg-[#0d2720]/85'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#e2c896]">
                    {dest.index}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      active
                        ? 'bg-[#d95d39] text-white'
                        : 'bg-white/10 text-[#dce5e1]'
                    }`}
                  >
                    <MapPin className="h-2.5 w-2.5" />
                    {dest.state}
                  </span>
                </div>
                <p className="font-editorial mt-3 text-lg font-bold leading-snug text-[#fffdf9] sm:text-xl">
                  {dest.name}
                </p>

                {/* Active Animated Progress Track */}
                <div className="mt-3.5 h-1 w-full overflow-hidden rounded-full bg-white/15">
                  {active && (
                    <motion.div
                      key={`bar-${dest.id}-${activeIdx}`}
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 4.2, ease: 'linear' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#e2c896] to-[#d95d39]"
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
