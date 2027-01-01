import React from 'react';
import { motion } from 'framer-motion';
import { Clock, HeartHandshake, MessageCircle, ReceiptText, ShieldCheck, Wind } from 'lucide-react';
import { WHY_CHOOSE_US, WhyChooseItem } from '../../config/siteConfig';
import { EASE_PREMIUM, SectionEyebrow, SectionReveal, TextReveal } from '../motion/MotionPrimitives';

const ICON_MAP: Record<WhyChooseItem['icon'], React.FC<{ className?: string }>> = {
  wind: Wind,
  shield: ShieldCheck,
  receipt: ReceiptText,
  clock: Clock,
  message: MessageCircle,
  heart: HeartHandshake,
};

export const WhyChooseUs: React.FC = () => (
  <section id="why-us" className="bg-[#f4f1ea] py-16 sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <SectionReveal><SectionEyebrow>Why Choose Us</SectionEyebrow></SectionReveal>
        <TextReveal text="Why Travel with Vishal?" className="font-editorial mt-4 text-3xl font-bold text-[#0c211c] sm:text-4xl lg:text-5xl" />
        <SectionReveal delay={0.08}>
          <p className="mt-3 text-sm font-medium leading-relaxed text-[#3f554e] sm:text-base">
            Dependable cab services in Vapi and Silvassa planned around your comfort, safety, and schedule—with clear rates before you ride.
          </p>
        </SectionReveal>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {WHY_CHOOSE_US.map((item, i) => {
          const Icon = ICON_MAP[item.icon];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.48, delay: (i % 3) * 0.06, ease: EASE_PREMIUM }}
              className="ivory-card ivory-card-hover rounded-2xl p-6"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#112d26] text-[#e2c896]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-editorial mt-4 text-xl font-bold text-[#0c211c]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3f554e]">{item.description}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);
