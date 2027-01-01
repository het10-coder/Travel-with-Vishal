import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, CheckCircle2, PlaneLanding, PlaneTakeoff } from 'lucide-react';
import { AIRPORT_FARE_ROUTES, formatINR } from '../../config/siteConfig';
import { AirportRouteGraphic } from '../motion/RoadJourneyScene';
import { EASE_PREMIUM, SectionEyebrow, SectionReveal, TextReveal } from '../motion/MotionPrimitives';

export const AirportTransfers: React.FC<{
  onBookAirport: (vehicleId: string, preset: { pickup: string; destination: string; notes: string }) => void;
}> = ({ onBookAirport }) => (
  <section
    id="airport-transfers"
    className="relative overflow-hidden bg-[#0c211c] py-20 sm:py-28"
  >
    {/* REAL LIVE-MOTION MUMBAI AIRPORT TERMINAL 2 BACKGROUND */}
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <img
        src="/images/mumbai-airport.jpg"
        alt="Mumbai Airport Terminal 2 exterior canopy for Vapi and Silvassa airport pickup and drop taxi service"
        loading="lazy"
        decoding="async"
        className="anim-highway-live h-full w-full object-cover object-center"
      />
      {/* Balanced warm-dusk emerald gradient preserving real T2 canopy architecture */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0b1d18]/85 via-[#0c211c]/58 to-[#0b1d18]/88" />
      <div className="anim-speed-streak absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#e2c896]/15 to-transparent" />
    </div>

    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e2c896]/60 to-transparent" />
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#e2c896]/60 to-transparent" />

    <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <SectionReveal>
          <SectionEyebrow light>Airport Cab Service • Vapi &amp; Silvassa</SectionEyebrow>
        </SectionReveal>
        <TextReveal
          text="Mumbai Airport & Surat Airport Transfers."
          className="font-editorial mt-4 text-3xl font-bold text-[#fffdf9] drop-shadow-sm sm:text-4xl lg:text-5xl"
        />
        <p className="mt-3 text-sm font-semibold text-[#e8efe9] sm:text-base">
          Same fixed fare both ways for <strong>Vapi &amp; Silvassa to Mumbai Airport</strong> and <strong>Surat Airport</strong> pickup and drop cabs. Onward <strong>Mumbai Airport cab to Surat</strong> and outstation rides are available on enquiry.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {AIRPORT_FARE_ROUTES.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: EASE_PREMIUM }}
            className="rounded-[2rem] border border-[#e2c896]/40 bg-[#fffdf9]/95 p-6 shadow-[0_28px_70px_-24px_rgba(4,15,12,0.75)] backdrop-blur-xl sm:p-7"
          >
            <AirportRouteGraphic origin={r.origin} destination={r.destination} delay={i * 0.35} />

            <h3 className="font-editorial mt-5 text-2xl font-bold text-[#0c211c]">
              {r.origin} ↔ {r.destination}
            </h3>
            <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#184237]">
              Same Fixed Fare — Pickup &amp; Drop
            </p>

            <div className="mt-4 space-y-2.5">
              {r.fares.map((f) => (
                <div
                  key={f.vehicleLabel}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#112d26]/12 bg-[#f4f1ea] px-4 py-3.5 transition hover:border-[#d95d39]/60"
                >
                  <span className="text-sm font-extrabold text-[#0c211c]">{f.vehicleLabel}</span>
                  <div className="ml-auto flex items-center gap-3">
                    <span className="font-sans text-lg font-extrabold tabular-nums tracking-tight text-[#0c211c] sm:text-xl">
                      {formatINR(f.price)}
                    </span>
                    <a
                      href="#home"
                      onClick={() =>
                        onBookAirport(f.vehicleIds[0], {
                          pickup: r.origin,
                          destination: r.destination,
                          notes: `Airport Transfer: ${r.origin} ↔ ${r.destination} (${f.vehicleLabel})`,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-xl bg-[#d95d39] px-3.5 py-2 text-xs font-extrabold text-white transition hover:bg-[#b84423]"
                    >
                      Book <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Two-way explicit quick direction buttons */}
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              <a
                href="#home"
                onClick={() =>
                  onBookAirport('swift-dzire', {
                    pickup: r.origin,
                    destination: r.destination,
                    notes: `Airport Drop: ${r.origin} to ${r.destination} (toll & driver charges included)`,
                  })
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#112d26] px-3 py-2.5 text-xs font-bold text-[#f4f1ea] transition hover:bg-[#184237]"
              >
                <PlaneTakeoff className="h-3.5 w-3.5 text-[#e2c896]" />
                Drop to {r.destination}
              </a>
              <a
                href="#home"
                onClick={() =>
                  onBookAirport('swift-dzire', {
                    pickup: r.destination,
                    destination: r.origin,
                    notes: `Airport Pickup: ${r.destination} to ${r.origin} (parking charges extra)`,
                  })
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#112d26]/20 bg-white px-3 py-2.5 text-xs font-bold text-[#112d26] transition hover:border-[#d95d39] hover:text-[#d95d39]"
              >
                <PlaneLanding className="h-3.5 w-3.5 text-[#d95d39]" />
                Pickup from {r.destination}
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fare Terms Strip */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 text-xs">
        <div className="flex items-center gap-2.5 rounded-2xl border border-[#e2c896]/40 bg-[#0c211c]/90 px-4 py-3.5 font-bold text-[#fffdf9] backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#e2c896]" />
          <span><strong>Airport Drop: Toll &amp; driver charges included.</strong></span>
        </div>
        <div className="flex items-center gap-2.5 rounded-2xl border border-[#d95d39]/60 bg-[#0c211c]/90 px-4 py-3.5 font-bold text-[#fffdf9] backdrop-blur-md">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#d95d39]" />
          <span><strong>Airport Pickup: Parking charges are extra.</strong></span>
        </div>
      </div>
    </div>
  </section>
);
