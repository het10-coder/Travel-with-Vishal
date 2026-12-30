import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock } from 'lucide-react';
import { FLEET_VEHICLES, LOCAL_DUTY_PACKAGE, formatINR } from '../../config/siteConfig';
import { SectionEyebrow, SectionReveal, TextReveal } from '../motion/MotionPrimitives';

export const PricingOverview: React.FC<{
  onBookVehicle: (id: string, extra?: { notes?: string }) => void;
}> = ({ onBookVehicle }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIdx((prev) => (prev + 1) % FLEET_VEHICLES.length);
      }
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  const activeVehicle = FLEET_VEHICLES[activeIdx];

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#0c211c] py-20 sm:py-28"
    >
      {/* LIVE CONTINUOUSLY LOOPING 6-VEHICLE SHOWCASE BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img
            key={activeVehicle.id}
            src={activeVehicle.image}
            alt=""
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1.12 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.15, ease: 'easeInOut' },
              scale: { duration: 4.5, ease: 'easeOut' },
            }}
            style={{ objectPosition: activeVehicle.imagePosition ?? '50% 56%' }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        {/* Balanced botanical-emerald scrim preserving crisp live vehicle motion & razor-sharp text contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1f1a]/88 via-[#0c211c]/62 to-[#0b1f1a]/90" />
        <div className="anim-speed-streak absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#e2c896]/14 to-transparent" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e2c896]/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e2c896]/60 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <SectionReveal>
              <SectionEyebrow light>Tariff</SectionEyebrow>
            </SectionReveal>
            <TextReveal
              text="Simple, Published Rates."
              className="font-editorial mt-4 text-3xl font-bold text-[#fffdf9] drop-shadow-sm sm:text-4xl lg:text-5xl"
            />
          </div>

          {/* Live Now-Showing Indicator */}
          <div className="flex items-center gap-3 rounded-2xl border border-[#e2c896]/40 bg-[#0c211c]/85 px-4 py-2.5 backdrop-blur-md">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#d95d39]" />
            <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#e2c896]">
              Live Showcase: {activeVehicle.name}
            </span>
            <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
              {FLEET_VEHICLES.map((v, i) => (
                <span
                  key={v.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIdx ? 'w-5 bg-[#e2c896]' : 'w-1.5 bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* PER-KM FARES — LARGER & BOLDER */}
          <div className="overflow-hidden rounded-[2rem] border border-[#e2c896]/40 bg-[#fffdf9]/95 shadow-[0_28px_70px_-24px_rgba(4,15,12,0.75)] backdrop-blur-xl lg:col-span-7">
            <div className="flex items-center justify-between bg-[#112d26] px-6 py-5 text-[#f4f1ea]">
              <h3 className="font-editorial text-2xl font-bold sm:text-3xl">Per-KM Fares</h3>
              <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#e2c896]">
                All AC
              </span>
            </div>
            <div className="divide-y divide-[#112d26]/12">
              {FLEET_VEHICLES.map((v) => (
                <div
                  key={v.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 transition hover:bg-[#ebe5d8]/65 sm:flex-nowrap sm:gap-4 sm:px-6"
                >
                  <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                    <img
                      src={v.image}
                      alt={v.name}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: v.thumbPosition ?? '50% 56%' }}
                      className="h-12 w-20 shrink-0 rounded-xl border border-[#112d26]/15 bg-[#0c211c] object-cover shadow-sm sm:h-14 sm:w-24"
                    />
                    <div className="min-w-0">
                      <p className="text-base font-extrabold leading-tight text-[#0c211c] sm:text-lg">
                        {v.name}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#2f4941] sm:text-sm">
                        {v.seatingLabel}
                      </p>
                    </div>
                  </div>
                  <div className="ml-auto flex shrink-0 items-center gap-2.5 sm:gap-3.5">
                    <span className="font-sans text-xl font-extrabold tabular-nums tracking-tight text-[#0c211c] sm:text-2xl">
                      ₹{v.ratePerKm}/km
                    </span>
                    <a
                      href="#home"
                      onClick={() => onBookVehicle(v.id)}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#112d26]/20 bg-white text-[#112d26] transition hover:border-[#d95d39] hover:bg-[#d95d39] hover:text-white"
                      aria-label={`Reserve ${v.name}`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* LOCAL DUTY — LARGER & BOLDER */}
          <div className="flex flex-col rounded-[2rem] border border-[#e2c896]/40 bg-[#fffdf9]/95 p-6 shadow-[0_28px_70px_-24px_rgba(4,15,12,0.75)] backdrop-blur-xl sm:p-8 lg:col-span-5">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#d95d39]/15 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#b84423] sm:text-sm">
              <Clock className="h-4 w-4" /> 8 Hours / 80 KM
            </span>
            <h3 className="font-editorial mt-4 text-3xl font-bold text-[#0c211c] sm:text-4xl">
              Local Duty
            </h3>
            <p className="mt-1.5 text-sm font-bold text-[#3e524c]">
              City meetings, family visits &amp; full-day local rides.
            </p>
            <div className="mt-6 space-y-3.5">
              {LOCAL_DUTY_PACKAGE.fares.map((item) => (
                <div
                  key={item.vehicleLabel}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#112d26]/12 bg-[#f4f1ea] px-5 py-4 transition hover:border-[#d95d39]"
                >
                  <span className="text-base font-extrabold text-[#0c211c] sm:text-lg">
                    {item.vehicleLabel}
                  </span>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="font-sans text-2xl font-extrabold tabular-nums tracking-tight text-[#c84b28] sm:text-[1.75rem]">
                      {formatINR(item.price)}
                    </span>
                    <a
                      href="#home"
                      onClick={() =>
                        onBookVehicle(item.vehicleIds[0], {
                          notes: `Local Duty 8 Hours / 80 KM (${item.vehicleLabel} – ${formatINR(item.price)})`,
                        })
                      }
                      aria-label={`Book Local Duty ${item.vehicleLabel}`}
                      className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#112d26] text-[#f4f1ea] transition hover:bg-[#d95d39]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
