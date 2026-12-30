import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  Bus,
  Compass,
  Plane,
  Repeat,
  Sparkles,
  Users,
} from 'lucide-react';
import { SERVICES_LIST, ServiceItem } from '../../config/siteConfig';
import { SectionEyebrow, SectionReveal, TextReveal } from '../motion/MotionPrimitives';

const ICONS: Record<ServiceItem['icon'], React.FC<{ className?: string }>> = {
  building: Building2,
  compass: Compass,
  arrowRight: ArrowRight,
  repeat: Repeat,
  plane: Plane,
  users: Users,
  briefcase: Briefcase,
  sparkles: Sparkles,
  bus: Bus,
};

const DESTINATION_SERIES = [
  { id: 'somnath', label: 'Somnath Mandir, Gujarat', image: '/images/dest-somnath.jpg' },
  { id: 'salangpur', label: 'Salangpur Hanumanji Temple', image: '/images/dest-salangpur.jpg' },
  { id: 'wedding', label: 'Wedding & Event Venues', image: '/images/dest-wedding.jpg' },
  { id: 'corporate', label: 'Corporate Travel', image: '/images/dest-corporate.jpg' },
  { id: 'family', label: 'Family Outstation Trips', image: '/images/dest-family.jpg' },
  { id: 'airport', label: 'Mumbai Airport Transfers', image: '/images/mumbai-airport.jpg' },
];

export const ServicesSection: React.FC<{ onSelectService: (title: string) => void }> = ({
  onSelectService,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIdx((prev) => (prev + 1) % DESTINATION_SERIES.length);
      }
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

  const current = DESTINATION_SERIES[activeIdx];

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#0c211c] py-20 sm:py-28"
    >
      {/* LIVE REPEATING OUTSTATION & SERVICE PHOTO SERIES BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img
            key={current.id}
            src={current.image}
            alt={current.label}
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1.12 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.15, ease: 'easeInOut' },
              scale: { duration: 4.8, ease: 'easeOut' },
            }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1f1a]/88 via-[#0c211c]/60 to-[#0b1f1a]/90" />
        <div className="anim-speed-streak absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#e2c896]/14 to-transparent" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e2c896]/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e2c896]/60 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <SectionReveal>
              <SectionEyebrow light>Services &amp; Destinations</SectionEyebrow>
            </SectionReveal>
            <TextReveal
              text="Where Can We Take You?"
              className="font-editorial mt-4 text-3xl font-bold text-[#fffdf9] drop-shadow-sm sm:text-4xl lg:text-5xl"
            />
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#e2c896]/40 bg-[#0c211c]/90 px-4 py-2.5 backdrop-blur-md">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#d95d39]" />
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#e2c896]">
              {current.label}
            </span>
            <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
              {DESTINATION_SERIES.map((d, i) => (
                <span
                  key={d.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIdx ? 'w-5 bg-[#e2c896]' : 'w-1.5 bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <a
                key={s.id}
                href="#home"
                onClick={() => onSelectService(s.title)}
                className={`group flex items-center justify-between gap-4 rounded-2xl border p-5 shadow-lg backdrop-blur-md transition hover:-translate-y-0.5 ${
                  s.highlight
                    ? 'border-[#e2c896]/50 bg-[#0f2922]/90 text-[#fffdf9] hover:border-[#d95d39]'
                    : 'border-white/50 bg-[#fffdf9]/95 text-[#0c211c] hover:border-[#d95d39]'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                      s.highlight ? 'bg-white/10 text-[#e2c896]' : 'bg-[#ebe5d8] text-[#112d26]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="truncate font-editorial text-lg font-bold">{s.title}</span>
                </div>
                <ArrowUpRight
                  className={`h-5 w-5 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                    s.highlight ? 'text-[#e2c896]' : 'text-[#d95d39]'
                  }`}
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
