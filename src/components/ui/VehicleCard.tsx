import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Snowflake, Users } from 'lucide-react';
import { Vehicle } from '../../config/siteConfig';
import { EASE_PREMIUM } from '../motion/MotionPrimitives';

interface VehicleCardProps {
  vehicle: Vehicle;
  index: number;
  onBook: (id: string) => void;
}

/**
 * Perfectly balanced, uniform-height showroom card:
 * - Landscape photos (Swift Dzire, Innova Crysta, Urbania, Tempo Traveller) fill the full 16:10 frame cleanly with ZERO cropped bumpers.
 * - Portrait brochure posters (Hyundai Aura, Ertiga) render full & untouched (`object-contain`) centered over a soft cinema-blurred backdrop of the same photo.
 * - Every card aligns to identical top/bottom pixel baselines across the wide 3×2 desktop grid.
 */
export const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, index, onBook }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const rotateX = useSpring(rx, { stiffness: 220, damping: 22 });
  const rotateY = useSpring(ry, { stiffness: 220, damping: 22 });
  const glare = useMotionTemplate`radial-gradient(280px circle at ${gx}% ${gy}%, rgba(226,200,150,0.16), transparent 70%)`;

  const isPoster = vehicle.imageFit === 'contain';

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || window.matchMedia('(pointer: coarse)').matches) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    rx.set((py - 0.5) * -5);
    ry.set((px - 0.5) * 5);
    gx.set(px * 100);
    gy.set(py * 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.06, ease: EASE_PREMIUM }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.article
        ref={ref}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={onMove}
        onMouseLeave={() => {
          setHovered(false);
          rx.set(0);
          ry.set(0);
        }}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="fleet-glass-card group relative flex h-full flex-col overflow-hidden rounded-3xl"
      >
        <motion.div
          style={{ background: glare }}
          className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* UNIFORM 16:10 IMAGE STAGE — Zero cropped bumpers, zero distorted posters */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b1915]">
          {isPoster && (
            <img
              src={vehicle.image}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full scale-115 object-cover opacity-55 blur-xl"
            />
          )}
          <img
            src={vehicle.image}
            alt={vehicle.alt}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: vehicle.imagePosition ?? '50% 50%' }}
            className={`relative z-[2] h-full w-full transition-transform duration-700 ease-out group-hover:scale-105 ${
              isPoster ? 'object-contain p-1' : 'object-cover'
            }`}
          />
          <div className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-[#0b1f1a]/60 via-transparent to-transparent" />

          <span className="absolute left-3.5 top-3.5 z-20 rounded-full border border-[#e2c896]/45 bg-[#0c211c]/85 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#e2c896] backdrop-blur-md">
            {vehicle.categoryLabel}
          </span>
          {vehicle.featured && (
            <span className="absolute right-3.5 top-3.5 z-20 rounded-full bg-[#d95d39] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
              Popular
            </span>
          )}
          <span className="font-mono absolute bottom-3 right-3.5 z-20 rounded-xl border border-[#e2c896]/50 bg-[#0b1f1a]/90 px-3 py-1.5 text-sm font-extrabold text-[#fffdf9] shadow-lg">
            ₹{vehicle.ratePerKm}
            <span className="ml-0.5 text-[11px] font-bold text-[#e2c896]">/km</span>
          </span>
        </div>

        {/* ALIGNED CARD BODY — flex-1 pushes CTA cleanly to identical bottom baseline */}
        <div className="relative z-20 flex flex-1 flex-col p-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#e2c896]/85">
            0{index + 1} / AIR-CONDITIONED
          </p>
          <h3 className="font-editorial mt-1.5 text-2xl font-bold leading-tight text-[#fffdf9] transition group-hover:text-[#e2c896]">
            {vehicle.name}
          </h3>
          <div className="mt-3 flex items-center gap-2 text-xs font-bold text-[#fffdf9]">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5">
              <Users className="h-3.5 w-3.5 text-[#e2c896]" />
              {vehicle.seating} Seater
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5">
              <Snowflake className="h-3.5 w-3.5 text-[#d95d39]" />
              Full AC
            </span>
          </div>

          <div className="mt-auto pt-5">
            <a
              href="#home"
              onClick={() => onBook(vehicle.id)}
              className="btn-sheen inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#d95d39] px-5 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-[0_12px_28px_-10px_rgba(217,93,57,0.75)] transition hover:bg-[#c54d2b]"
            >
              Reserve Ride <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};
