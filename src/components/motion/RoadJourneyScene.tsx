import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';
import { EASE_PREMIUM } from './MotionPrimitives';

/**
 * Bidirectional two-way animated airport route graphic showing FULL names
 * and explicitly indicating the same fixed fare applies in both directions:
 *   Silvassa / Vapi  →  Mumbai Airport / Surat Airport  (Drop)
 *   Mumbai Airport / Surat Airport  →  Silvassa / Vapi  (Pickup)
 */
export const AirportRouteGraphic: React.FC<{
  origin: string;
  destination: string;
  delay?: number;
}> = ({ origin, destination, delay = 0 }) => (
  <div className="rounded-2xl border border-[#e2c896]/40 bg-[#0c211c]/85 p-4 text-[#fffdf9] backdrop-blur-md sm:p-5">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-left">
        <p className="font-editorial text-base font-bold leading-tight text-[#fffdf9] sm:text-lg">
          {origin}
        </p>
        <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#e2c896]">
          Pickup / Drop
        </p>
      </div>

      {/* Bidirectional two-way animated corridor */}
      <div className="relative flex-1 px-1 sm:px-3">
        <svg viewBox="0 0 220 56" className="h-14 w-full overflow-visible" fill="none" aria-hidden="true">
          {/* Upper arc: Silvassa / Vapi → Airport */}
          <path d="M 8 22 Q 110 2 212 22" stroke="#e2c896" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.55" />
          <motion.path
            d="M 8 22 Q 110 2 212 22"
            stroke="#e2c896"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 1.2, delay, ease: EASE_PREMIUM }}
          />
          {/* Arrowhead right */}
          <path d="M 204 17 L 213 22 L 204 27" stroke="#e2c896" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Forward moving dot (Left → Right: Drop) */}
          <motion.circle
            r="4.2"
            fill="#e2c896"
            stroke="#0c211c"
            strokeWidth="1.4"
            animate={{ cx: [10, 110, 210], cy: [21, 12, 21] }}
            transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut', delay }}
          />

          {/* Lower arc: Airport → Silvassa / Vapi */}
          <path d="M 212 34 Q 110 54 8 34" stroke="#d95d39" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.55" />
          <motion.path
            d="M 212 34 Q 110 54 8 34"
            stroke="#d95d39"
            strokeWidth="2.4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 1.2, delay: delay + 0.25, ease: EASE_PREMIUM }}
          />
          {/* Arrowhead left */}
          <path d="M 16 29 L 7 34 L 16 39" stroke="#d95d39" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Return moving dot (Right → Left: Pickup) */}
          <motion.circle
            r="4.2"
            fill="#d95d39"
            stroke="#fffdf9"
            strokeWidth="1.2"
            animate={{ cx: [210, 110, 10], cy: [35, 44, 35] }}
            transition={{ duration: 2.9, repeat: Infinity, ease: 'easeInOut', delay: delay + 1.4 }}
          />

          {/* Endpoint nodes */}
          <circle cx="8" cy="28" r="4.5" fill="#fffdf9" stroke="#112d26" strokeWidth="1.8" />
          <circle cx="212" cy="28" r="4.5" fill="#fffdf9" stroke="#112d26" strokeWidth="1.8" />
        </svg>

        <div className="-mt-1 flex justify-center">
          <span className="inline-flex items-center gap-1 rounded-full border border-[#e2c896]/40 bg-[#14372e] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#e2c896]">
            <ArrowLeftRight className="h-3 w-3 text-[#d95d39]" />
            Same Fare Both Ways
          </span>
        </div>
      </div>

      <div className="text-left sm:text-right">
        <p className="font-editorial text-base font-bold leading-tight text-[#e2c896] sm:text-lg">
          {destination}
        </p>
        <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#d95d39]">
          Pickup / Drop
        </p>
      </div>
    </div>
  </div>
);
