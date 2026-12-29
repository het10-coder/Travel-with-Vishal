import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export const SectionReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}> = ({ children, className = '', delay = 0, y = 24 }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: 0.66, delay, ease: EASE_PREMIUM }}
    className={className}
  >
    {children}
  </motion.div>
);

export const TextReveal: React.FC<{
  text: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  immediate?: boolean;
}> = ({ text, className = '', delay = 0, as = 'h2', immediate = false }) => {
  const words = text.split(' ');
  const MotionTag = motion[as];
  return (
    <MotionTag className={className} aria-label={text}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="mr-[0.23em] inline-block overflow-hidden pb-[0.06em] align-bottom"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '108%', opacity: 0 }}
            {...(immediate
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: { once: true, amount: 'some' },
                })}
            transition={{ duration: 0.62, delay: delay + index * 0.05, ease: EASE_PREMIUM }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
};

export const MagneticButton: React.FC<{
  children: React.ReactNode;
  className?: string;
  strength?: number;
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}> = ({ children, className = '', strength = 0.2, onClick, href, target, rel, type = 'button', ariaLabel }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || window.matchMedia('(pointer: coarse)').matches) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.97 }}
      className="inline-block"
    >
      {href ? (
        <a href={href} target={target} rel={rel} onClick={onClick} aria-label={ariaLabel} className={className}>
          {children}
        </a>
      ) : (
        <button type={type} onClick={onClick} aria-label={ariaLabel} className={className}>
          {children}
        </button>
      )}
    </motion.div>
  );
};

export const AnimatedCounter: React.FC<{ value: number; prefix?: string; suffix?: string }> = ({
  value,
  prefix = '',
  suffix = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1050, 1);
      setDisplay(Math.round((1 - Math.pow(1 - p, 3)) * value));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  );
};

export const ParallaxLayer: React.FC<{
  children: React.ReactNode;
  className?: string;
  offset?: number;
}> = ({ children, className = '', offset = 28 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
};

export const BrandLogoMark: React.FC<{
  className?: string;
  animateDraw?: boolean;
  onDark?: boolean;
}> = ({ className = 'w-11 h-11', onDark = false }) => (
  <img
    src="/images/logo.jpg"
    alt="Travel with Vishal logo"
    className={`object-contain ${
      onDark
        ? 'rounded-xl bg-[#f6f5f0] p-1 shadow-sm'
        : 'rounded-xl mix-blend-multiply'
    } ${className}`}
  />
);

export const SectionEyebrow: React.FC<{ children: React.ReactNode; light?: boolean }> = ({
  children,
  light = false,
}) => (
  <div
    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] ${
      light
        ? 'border-[#e2c896]/40 bg-white/10 text-[#e2c896]'
        : 'border-[#112d26]/15 bg-[#fffdf9] text-[#184237] shadow-sm'
    }`}
  >
    <span className="h-1.5 w-1.5 rounded-full bg-[#d95d39]" />
    {children}
  </div>
);

export const EditorialMarquee: React.FC = () => {
  const items = [
    'Silvassa & Vapi',
    'Mumbai Airport',
    'Surat Airport',
    'Swift Dzire ₹11/km',
    'Hyundai Aura ₹12/km',
    'Ertiga ₹13/km',
    'Innova Crysta ₹20/km',
    'Urbania ₹35/km',
    'Tempo Traveller ₹30/km',
    '8 Hours / 80 KM Local Duty',
    'Family & Group Travel',
  ];
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-[#c29b57]/30 bg-[#112d26] py-3.5 text-[#f4f1ea]" aria-hidden="true">
      <div className="anim-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em]">
        {loop.map((label, i) => (
          <span key={i} className="inline-flex items-center gap-8">
            <span>{label}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#d95d39]" />
          </span>
        ))}
      </div>
    </div>
  );
};
