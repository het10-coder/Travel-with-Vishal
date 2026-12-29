import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';
import { EASE_PREMIUM } from './MotionPrimitives';

const MiniCar: React.FC<{ bodyColor: string; windowColor: string }> = ({
  bodyColor,
  windowColor,
}) => (
  <g>
    {/* Subtle warm headlight cone */}
    <path d="M 10 -4.5 L 18 -7 L 18 -1 Z" fill="#fff3cc" opacity="0.55" />
    {/* Sleek sedan silhouette riding right on top of the curve */}
    <path
      d="M -10 -2 L -10 -5.2 L -5.5 -6 L -2.5 -10 L 3.8 -10 L 6.8 -6 L 10.2 -5 L 10.6 -2 Z"
      fill={bodyColor}
      stroke="#0c211c"
      strokeWidth="0.6"
      strokeLinejoin="round"
    />
    {/* Cabin windows */}
    <path d="M -4.2 -6.2 L -1.9 -9 L 3.1 -9 L 5.4 -6.2 Z" fill={windowColor} />
    {/* Headlight */}
    <circle cx="10.2" cy="-4.1" r="1.05" fill="#fffdf2" />
    {/* Wheels */}
    <circle cx="-5.8" cy="-1.6" r="2.1" fill="#0c211c" stroke="#fffdf9" strokeWidth="0.6" />
    <circle cx="5.8" cy="-1.6" r="2.1" fill="#0c211c" stroke="#fffdf9" strokeWidth="0.6" />
  </g>
);

/**
 * Bidirectional two-way animated airport route graphic showing FULL names,
 * looping mini cars traveling in both directions, and the same fixed fare badge:
 *   Silvassa / Vapi  →  Mumbai Airport / Surat Airport  (Drop)
 *   Mumbai Airport / Surat Airport  →  Silvassa / Vapi  (Pickup)
 */
export const AirportRouteGraphic: React.FC<{
  origin: string;
  destination: string;
  delay?: number;
}> = ({ origin, destination, delay = 0 }) => {
  const uid = useId().replace(/:/g, '');
  const fwdId = `twv-fwd-${uid}`;
  const revId = `twv-rev-${uid}`;

  return (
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

        {/* Bidirectional two-way animated corridor with looping mini cars */}
        <div className="relative flex-1 px-1 sm:px-3">
          <svg
            viewBox="0 0 220 58"
            className="h-14 w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            {/* Upper arc: Silvassa / Vapi → Airport */}
            <path
              id={fwdId}
              d="M 8 24 Q 110 4 212 24"
              stroke="#e2c896"
              strokeWidth="1.6"
              strokeDasharray="5 5"
              opacity="0.55"
            />
            <motion.path
              d="M 8 24 Q 110 4 212 24"
              stroke="#e2c896"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1.2, delay, ease: EASE_PREMIUM }}
            />
            <path
              d="M 204 19 L 213 24 L 204 29"
              stroke="#e2c896"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Looping outbound car (Left → Right: Drop) */}
            <g>
              <MiniCar bodyColor="#e2c896" windowColor="#0c211c" />
              <animateMotion
                dur="4.2s"
                begin={`${delay}s`}
                repeatCount="indefinite"
                rotate="auto"
              >
                <mpath href={`#${fwdId}`} />
              </animateMotion>
            </g>

            {/* Lower arc: Airport → Silvassa / Vapi */}
            <path
              id={revId}
              d="M 212 36 Q 110 56 8 36"
              stroke="#d95d39"
              strokeWidth="1.6"
              strokeDasharray="5 5"
              opacity="0.55"
            />
            <motion.path
              d="M 212 36 Q 110 56 8 36"
              stroke="#d95d39"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 1.2, delay: delay + 0.25, ease: EASE_PREMIUM }}
            />
            <path
              d="M 16 31 L 7 36 L 16 41"
              stroke="#d95d39"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Looping return car (Right → Left: Pickup — flipped vertically so rotate="auto" keeps roof UP) */}
            <g>
              <g transform="scale(1,-1)">
                <MiniCar bodyColor="#d95d39" windowColor="#fffdf9" />
              </g>
              <animateMotion
                dur="4.2s"
                begin={`${delay + 1.8}s`}
                repeatCount="indefinite"
                rotate="auto"
              >
                <mpath href={`#${revId}`} />
              </animateMotion>
            </g>

            {/* Endpoint nodes */}
            <circle cx="8" cy="30" r="4.5" fill="#fffdf9" stroke="#112d26" strokeWidth="1.8" />
            <circle cx="212" cy="30" r="4.5" fill="#fffdf9" stroke="#112d26" strokeWidth="1.8" />
          </svg>

          <div className="-mt-0.5 flex justify-center">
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
};
