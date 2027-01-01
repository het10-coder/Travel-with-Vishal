import React from 'react';
import { motion } from 'framer-motion';
import { FACTUAL_STATS } from '../../config/siteConfig';
import { AnimatedCounter, EASE_PREMIUM, SectionEyebrow, SectionReveal, TextReveal } from '../motion/MotionPrimitives';

export const AboutStats: React.FC = () => (
  <section id="about" className="bg-[#f4f1ea] py-16 sm:py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl text-center">
        <SectionReveal>
          <SectionEyebrow>About Travel with Vishal</SectionEyebrow>
        </SectionReveal>
        <TextReveal
          text="Trusted Rides. Transparent Pricing."
          className="font-editorial mt-4 text-3xl font-bold leading-[1.12] text-[#0c211c] sm:text-4xl lg:text-5xl"
        />
        <SectionReveal delay={0.08}>
          <p className="mx-auto mt-3.5 max-w-2xl text-sm font-medium leading-relaxed text-[#3f554e] sm:text-base">
            Travel with Vishal provides dependable AC cab and taxi services in Vapi, Gujarat and Silvassa, Dadra and Nagar Haveli. Book clean sedans, family MPVs, and 17-seater vans for Mumbai Airport pickup and drop, Surat Airport transfers, local city rides, and comfortable outstation journeys.
          </p>
        </SectionReveal>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
        {FACTUAL_STATS.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: EASE_PREMIUM }}
            className="ivory-card ivory-card-hover flex flex-col justify-between rounded-2xl p-6 text-center sm:p-7"
          >
            <div className="whitespace-nowrap font-editorial text-3xl font-bold tracking-tight text-[#0c211c] sm:text-4xl">
              <AnimatedCounter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </div>
            <p className="mt-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#d95d39]">
              {s.label}
            </p>
            <p className="mt-1 text-xs font-medium text-[#4f645d]">{s.sublabel}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
