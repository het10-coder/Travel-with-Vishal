import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Snowflake,
  Users,
} from 'lucide-react';
import {
  FLEET_VEHICLES,
  Vehicle,
  VehicleCategory,
} from '../../config/siteConfig';
import { HighwayCanvas } from '../ui/HighwayCanvas';
import {
  EASE_PREMIUM,
  SectionEyebrow,
  SectionReveal,
  TextReveal,
} from '../motion/MotionPrimitives';

type FilterKey = 'all' | VehicleCategory;

const FILTERS: { id: FilterKey; label: string }[] = [
  { id: 'all', label: 'All (6)' },
  { id: 'sedan', label: 'Sedans' },
  { id: 'mpv', label: 'MPVs' },
  { id: 'van', label: '17-Seater' },
];

type ArcSlot = {
  side: 'left' | 'right';
  topPct: string;
  /** Offset from left (for left arc) or right (for right arc) on lg+ */
  edgeOffsetClass: string;
  rotateY: number;
  rotateZ: number;
  depthScale: number;
  floatDelay: number;
  anchorX: number;
  anchorY: number;
};

const LEFT_SLOTS: ArcSlot[] = [
  {
    side: 'left',
    topPct: '2.5%',
    edgeOffsetClass: 'left-[3%] lg:left-[7%] xl:left-[9%]',
    rotateY: 16,
    rotateZ: -2,
    depthScale: 0.95,
    floatDelay: 0,
    anchorX: 280,
    anchorY: 112,
  },
  {
    side: 'left',
    topPct: '33%',
    edgeOffsetClass: 'left-[1%] lg:left-[1.5%] xl:left-[2.5%]',
    rotateY: 10,
    rotateZ: 0,
    depthScale: 1,
    floatDelay: 1.2,
    anchorX: 176,
    anchorY: 345,
  },
  {
    side: 'left',
    topPct: '63.5%',
    edgeOffsetClass: 'left-[3%] lg:left-[7%] xl:left-[9%]',
    rotateY: 15,
    rotateZ: 1.8,
    depthScale: 0.97,
    floatDelay: 2.3,
    anchorX: 280,
    anchorY: 576,
  },
];

const RIGHT_SLOTS: ArcSlot[] = [
  {
    side: 'right',
    topPct: '2.5%',
    edgeOffsetClass: 'right-[3%] lg:right-[7%] xl:right-[9%]',
    rotateY: -16,
    rotateZ: 2,
    depthScale: 0.95,
    floatDelay: 0.7,
    anchorX: 1160,
    anchorY: 112,
  },
  {
    side: 'right',
    topPct: '33%',
    edgeOffsetClass: 'right-[1%] lg:right-[1.5%] xl:right-[2.5%]',
    rotateY: -10,
    rotateZ: 0,
    depthScale: 1,
    floatDelay: 1.8,
    anchorX: 1264,
    anchorY: 345,
  },
  {
    side: 'right',
    topPct: '63.5%',
    edgeOffsetClass: 'right-[3%] lg:right-[7%] xl:right-[9%]',
    rotateY: -15,
    rotateZ: -1.8,
    depthScale: 0.97,
    floatDelay: 2.9,
    anchorX: 1160,
    anchorY: 576,
  },
];

export const FleetShowcase: React.FC<{
  onBookVehicle: (id: string) => void;
}> = ({ onBookVehicle }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const speedBoostRef = useRef(0);

  const [filter, setFilter] = useState<FilterKey>('all');
  const [activeId, setActiveId] = useState<string>(FLEET_VEHICLES[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileIdx, setMobileIdx] = useState(0);

  // Scroll-linked parallax for the semicircular vehicle arcs & highway speed boost
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const leftArcX = useTransform(scrollYProgress, [0, 0.5, 1], [-18, 0, -16]);
  const rightArcX = useTransform(scrollYProgress, [0, 0.5, 1], [18, 0, 16]);
  const arcSpreadY = useTransform(scrollYProgress, [0, 0.5, 1], [16, 0, -16]);

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      speedBoostRef.current = Math.min(1, speedBoostRef.current + dy / 95);
    };
    const decay = () => {
      speedBoostRef.current = Math.max(0, speedBoostRef.current * 0.92);
      raf = requestAnimationFrame(decay);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(decay);
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const matchesFilter = (v: Vehicle) => filter === 'all' || v.category === filter;
  const mobileVehicles =
    filter === 'all'
      ? FLEET_VEHICLES
      : FLEET_VEHICLES.filter((v) => v.category === filter);

  const handleFilterChange = (next: FilterKey) => {
    setFilter(next);
    const matching =
      next === 'all'
        ? FLEET_VEHICLES
        : FLEET_VEHICLES.filter((v) => v.category === next);
    if (matching.length > 0) {
      setActiveId(matching[0].id);
      setMobileIdx(0);
      if (carouselRef.current) {
        carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      }
    }
  };

  const spotlightId = hoveredId ?? activeId;
  const spotlightVehicle =
    FLEET_VEHICLES.find((v) => v.id === spotlightId) ?? FLEET_VEHICLES[0];
  const leftVehicles = FLEET_VEHICLES.slice(0, 3);
  const rightVehicles = FLEET_VEHICLES.slice(3, 6);

  const handleBook = (id: string) => {
    onBookVehicle(id);
    const hero = document.getElementById('home');
    if (hero) hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollMobileTo = (index: number) => {
    const clamped = Math.max(0, Math.min(mobileVehicles.length - 1, index));
    setMobileIdx(clamped);
    setActiveId(mobileVehicles[clamped].id);
    const track = carouselRef.current;
    if (!track) return;
    const child = track.children[clamped] as HTMLElement | undefined;
    if (child) {
      track.scrollTo({
        left: child.offsetLeft - (track.clientWidth - child.clientWidth) / 2,
        behavior: 'smooth',
      });
    }
  };

  const renderPod = (vehicle: Vehicle, slot: ArcSlot, index: number) => {
    const matched = matchesFilter(vehicle);
    const isSpot = spotlightId === vehicle.id && matched;
    const isHovered = hoveredId === vehicle.id;

    return (
      <div
        key={vehicle.id}
        style={{ top: slot.topPct }}
        className={`absolute ${slot.edgeOffsetClass} w-[198px] lg:w-[244px] xl:w-[292px] ${
          isSpot ? 'z-30' : matched ? 'z-20' : 'z-10'
        }`}
      >
        <motion.div
          animate={{
            y: matched ? [0, -5, 0] : 0,
          }}
          transition={{
            y: {
              duration: 5 + (index % 3) * 0.65,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: slot.floatDelay,
            },
          }}
          style={{ perspective: 1100 }}
        >
          <motion.div
            onMouseEnter={() => matched && setHoveredId(vehicle.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => matched && setActiveId(vehicle.id)}
            role="button"
            tabIndex={matched ? 0 : -1}
            aria-label={`${vehicle.name}, ${vehicle.seatingLabel}, ₹${vehicle.ratePerKm} per kilometre`}
            onKeyDown={(e) => {
              if (matched && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                setActiveId(vehicle.id);
              }
            }}
            animate={{
              opacity: matched ? 1 : 0.16,
              scale: !matched ? 0.84 : isSpot ? 1.05 : slot.depthScale,
              rotateY: isHovered || isSpot ? 0 : slot.rotateY,
              rotateZ: isHovered || isSpot ? 0 : slot.rotateZ,
            }}
            transition={{ duration: 0.42, ease: EASE_PREMIUM }}
            className={`group relative overflow-hidden rounded-2xl border backdrop-blur-xl transition-shadow duration-300 ${
              matched ? 'cursor-pointer' : 'pointer-events-none blur-[1.5px]'
            } ${
              isSpot
                ? 'border-[#e2c896] bg-[#0e2a22]/95 shadow-[0_26px_58px_-16px_rgba(0,0,0,0.88),0_0_0_1px_rgba(217,93,57,0.48),0_0_36px_-8px_rgba(226,200,150,0.34)]'
                : 'border-[#e2c896]/35 bg-[#0b201b]/92 shadow-[0_20px_44px_-18px_rgba(0,0,0,0.82)] hover:border-[#e2c896]/80'
            }`}
          >
            {/* Fixed-height 16/9 Vehicle Frame + Internal Slide-Up Action Overlay (ZERO vertical growth!) */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#061511]">
              <img
                src={vehicle.image}
                alt={vehicle.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: vehicle.imagePosition ?? '50% 56%' }}
                className={`h-full w-full object-cover transition-transform duration-700 ${
                  isSpot ? 'scale-105' : 'group-hover:scale-105'
                }`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081a15]/85 via-transparent to-[#081a15]/30" />

              <span className="absolute left-2 top-2 rounded-full border border-[#e2c896]/45 bg-[#091c17]/85 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.13em] text-[#e2c896] backdrop-blur-md">
                {vehicle.categoryLabel}
              </span>
              {vehicle.featured && (
                <span className="absolute right-2 top-2 rounded-full bg-[#d95d39] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-white">
                  Popular
                </span>
              )}

              {/* Hover / Active Internal Glass Bar (no layout shift!) */}
              <div
                className={`absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-[#061511]/95 via-[#061511]/80 to-transparent px-2.5 pb-2 pt-5 transition-all duration-300 ${
                  isSpot ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0 pointer-events-none'
                }`}
              >
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#dce5e1]">
                  <Users className="h-3 w-3 text-[#e2c896]" />
                  {vehicle.seating}S • Full AC
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleBook(vehicle.id);
                  }}
                  className="btn-sheen inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#d95d39] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md transition hover:bg-[#c54d2b]"
                >
                  Book
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Compact Always-Visible Nameplate Bar */}
            <div className="flex items-center justify-between gap-2 px-3 py-2">
              <p className="truncate font-editorial text-sm font-bold text-[#fffdf9] lg:text-[15px]">
                <span className="mr-1.5 font-mono text-[10px] font-bold text-[#e2c896]/85">
                  0{index + 1}
                </span>
                {vehicle.name}
              </p>
              <span className="font-sans shrink-0 text-xs font-extrabold tabular-nums tracking-tight text-[#e2c896] lg:text-[14px]">
                ₹{vehicle.ratePerKm}/km
              </span>
            </div>
          </motion.div>

          {/* Subtle floating reflection shadow */}
          <div
            aria-hidden="true"
            className={`mx-auto mt-1.5 h-2.5 w-4/5 rounded-full bg-black/70 blur-md transition-opacity duration-300 ${
              matched ? 'opacity-75' : 'opacity-15'
            }`}
          />
        </motion.div>
      </div>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="fleet"
      className="relative overflow-hidden bg-[#061612] py-14 sm:py-16 lg:py-20"
    >
      {/* Top & bottom brushed champagne hairlines */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-px bg-gradient-to-r from-transparent via-[#e2c896]/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-px bg-gradient-to-r from-transparent via-[#e2c896]/60 to-transparent" />

      {/* Section Header */}
      <div className="relative z-30 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <SectionReveal>
              <SectionEyebrow light>Cinematic Highway Showroom</SectionEyebrow>
            </SectionReveal>
            <TextReveal
              text="Six Vehicles. One Highway."
              className="font-editorial mt-2.5 text-3xl font-bold text-[#fffdf9] sm:text-4xl lg:text-5xl"
            />
          </div>

          <div className="flex flex-nowrap gap-1 overflow-x-auto rounded-2xl border border-[#e2c896]/35 bg-[#0c211c]/90 p-1.5 shadow-lg backdrop-blur-md">
            {FILTERS.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleFilterChange(item.id)}
                  className={`relative whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                    active ? 'text-[#0c211c]' : 'text-[#dce5e1] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="fleet-semi-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#e2c896]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* DESKTOP & TABLET: SEMICIRCULAR CURVED STAGE + LIVE 3D HIGHWAY CENTER */}
      <div className="relative mx-auto mt-6 hidden max-w-[1440px] overflow-hidden md:block">
        <div className="relative h-[710px] w-full lg:h-[670px] xl:h-[750px]">
          {/* Live 3D Perspective Highway Canvas */}
          <div className="absolute inset-0 z-0">
            <HighwayCanvas speedBoostRef={speedBoostRef} />
          </div>

          {/* Champagne-Gold Symmetrical Semicircular Curved Arc Rails */}
          <svg
            viewBox="0 0 1440 720"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          >
            <defs>
              <linearGradient id="semiGoldRail" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(226,200,150,0.08)" />
                <stop offset="50%" stopColor="rgba(226,200,150,0.72)" />
                <stop offset="100%" stopColor="rgba(226,200,150,0.08)" />
              </linearGradient>
            </defs>
            {/* Left Semicircular Orbital Path */}
            <path
              d="M 412 18 C 122 140 122 548 412 670"
              fill="none"
              stroke="url(#semiGoldRail)"
              strokeWidth="2"
            />
            <path
              d="M 442 32 C 162 150 162 538 442 656"
              fill="none"
              stroke="rgba(226,200,150,0.28)"
              strokeWidth="1.2"
              strokeDasharray="6 8"
            />
            {/* Right Mirrored Semicircular Orbital Path */}
            <path
              d="M 1028 18 C 1318 140 1318 548 1028 670"
              fill="none"
              stroke="url(#semiGoldRail)"
              strokeWidth="2"
            />
            <path
              d="M 998 32 C 1278 150 1278 538 998 656"
              fill="none"
              stroke="rgba(226,200,150,0.28)"
              strokeWidth="1.2"
              strokeDasharray="6 8"
            />
            {/* Orbital Anchor Dots */}
            {[...LEFT_SLOTS, ...RIGHT_SLOTS].map((slot, i) => (
              <circle
                key={i}
                cx={slot.anchorX}
                cy={slot.anchorY}
                r="4.5"
                fill="#e2c896"
                opacity="0.7"
              />
            ))}
          </svg>

          {/* Left Semicircular Vehicle Group (3 Vehicles) */}
          <motion.div
            style={{ x: leftArcX, y: arcSpreadY }}
            className="pointer-events-none absolute inset-0 z-20 [&>div]:pointer-events-auto"
          >
            {leftVehicles.map((v, i) => renderPod(v, LEFT_SLOTS[i], i))}
          </motion.div>

          {/* Right Mirrored Semicircular Vehicle Group (3 Vehicles) */}
          <motion.div
            style={{ x: rightArcX, y: arcSpreadY }}
            className="pointer-events-none absolute inset-0 z-20 [&>div]:pointer-events-auto"
          >
            {rightVehicles.map((v, i) => renderPod(v, RIGHT_SLOTS[i], i + 3))}
          </motion.div>

          {/* Center Bottom Spotlight HUD Panel — Zero collision on tablet OR desktop! */}
          <div className="absolute inset-x-0 bottom-3 z-40 mx-auto w-[92%] max-w-[490px] px-2 lg:bottom-5 lg:max-w-[500px] xl:max-w-[520px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={spotlightVehicle.id}
                initial={{ opacity: 0, y: 12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                className="flex items-center justify-between gap-4 rounded-2xl border border-[#e2c896]/50 bg-[#091c17]/95 px-4 py-3 shadow-[0_24px_56px_-16px_rgba(0,0,0,0.88)] backdrop-blur-xl lg:px-5 lg:py-3.5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#d95d39]" />
                    <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#e2c896]">
                      {spotlightVehicle.categoryLabel}
                    </span>
                    <span className="text-[10px] font-bold text-[#dce5e1]">
                      • {spotlightVehicle.seatingLabel}
                    </span>
                  </div>
                  <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-0">
                    <h3 className="whitespace-nowrap font-editorial text-xl font-bold text-[#fffdf9] lg:text-[1.42rem]">
                      {spotlightVehicle.name}
                    </h3>
                    <span className="font-sans text-base font-extrabold tabular-nums tracking-tight text-[#e2c896] lg:text-xl">
                      ₹{spotlightVehicle.ratePerKm}/km
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleBook(spotlightVehicle.id)}
                  className="btn-sheen inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#d95d39] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg transition hover:bg-[#c54d2b]"
                >
                  Book This Vehicle
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* MOBILE: SIMPLIFIED VERTICAL CINEMATIC HIGHWAY BANNER + SWIPEABLE CAROUSEL */}
      <div className="relative z-20 mt-7 px-4 md:hidden">
        {/* Compact Live Highway Motion Banner */}
        <div className="relative h-[190px] w-full overflow-hidden rounded-2xl border border-[#e2c896]/35 shadow-2xl">
          <HighwayCanvas compact speedBoostRef={speedBoostRef} />
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex items-center justify-between px-3.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c896]/40 bg-[#081a15]/90 px-3 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#e2c896]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#d95d39]" />
              Live Highway
            </span>
            <span className="font-mono text-[10px] font-extrabold text-[#fffdf9]/90">
              {mobileIdx + 1} / {mobileVehicles.length}
            </span>
          </div>
        </div>

        {/* Swipeable Snap Carousel */}
        <div
          ref={carouselRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            const cardW = el.clientWidth * 0.84;
            if (cardW > 0) {
              const next = Math.round(el.scrollLeft / cardW);
              if (next >= 0 && next < mobileVehicles.length && next !== mobileIdx) {
                setMobileIdx(next);
                setActiveId(mobileVehicles[next].id);
              }
            }
          }}
          className="mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {mobileVehicles.map((v, i) => (
            <article
              key={v.id}
              className="w-[84vw] max-w-[340px] shrink-0 snap-center overflow-hidden rounded-3xl border border-[#e2c896]/40 bg-[#0c241d]/95 shadow-2xl backdrop-blur-md"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#061511]">
                <img
                  src={v.image}
                  alt={v.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: v.imagePosition ?? '50% 56%' }}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full border border-[#e2c896]/45 bg-[#081a15]/85 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#e2c896]">
                  {v.categoryLabel}
                </span>
                {v.featured && (
                  <span className="absolute right-3 top-3 rounded-full bg-[#d95d39] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white">
                    Popular
                  </span>
                )}
                <span className="font-sans absolute bottom-3 right-3 rounded-xl border border-[#e2c896]/50 bg-[#081a15]/95 px-3 py-1 text-base font-extrabold tabular-nums tracking-tight text-[#fffdf9]">
                  ₹{v.ratePerKm}
                  <span className="ml-0.5 text-xs font-extrabold text-[#e2c896]">/km</span>
                </span>
              </div>
              <div className="p-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#e2c896]/85">
                  0{i + 1} / AIR-CONDITIONED
                </p>
                <h3 className="font-editorial mt-1 text-2xl font-bold text-[#fffdf9]">
                  {v.name}
                </h3>
                <div className="mt-3 flex items-center gap-2 text-xs font-bold text-[#dce5e1]">
                  <span className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5">
                    <Users className="h-3.5 w-3.5 text-[#e2c896]" />
                    {v.seating} Seater
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5">
                    <Snowflake className="h-3.5 w-3.5 text-[#e2c896]" />
                    Full AC
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleBook(v.id)}
                  className="btn-sheen mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#d95d39] py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-white shadow-lg"
                >
                  Book This Vehicle
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile Carousel Controls */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {mobileVehicles.map((v, i) => (
              <button
                key={v.id}
                type="button"
                aria-label={`View ${v.name}`}
                onClick={() => scrollMobileTo(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === mobileIdx ? 'w-6 bg-[#e2c896]' : 'w-2 bg-white/30'
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous vehicle"
              onClick={() => scrollMobileTo(mobileIdx - 1)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e2c896]/35 bg-[#0c211c] text-[#fffdf9]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next vehicle"
              onClick={() => scrollMobileTo(mobileIdx + 1)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e2c896]/35 bg-[#0c211c] text-[#fffdf9]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
