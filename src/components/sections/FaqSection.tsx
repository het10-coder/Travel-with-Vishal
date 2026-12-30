import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../../config/siteConfig';
import { EASE_PREMIUM, SectionEyebrow, SectionReveal, TextReveal } from '../motion/MotionPrimitives';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  return (
    <section id="faq" className="bg-[#ebe5d8] py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionReveal><SectionEyebrow>FAQ</SectionEyebrow></SectionReveal>
          <TextReveal text="Quick Answers." className="font-editorial mt-4 text-3xl font-semibold text-[#112d26] sm:text-4xl" />
        </div>
        <div className="mt-9 space-y-2.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="overflow-hidden rounded-2xl border border-[#112d26]/12 bg-[#fffdf9]">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-editorial text-base font-semibold text-[#112d26] sm:text-lg">{item.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                      isOpen ? 'border-[#d95d39] bg-[#d95d39] text-white' : 'border-[#112d26]/15 text-[#112d26]'
                    }`}
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE_PREMIUM }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-[#112d26]/10 px-5 pb-4 pt-3 text-sm leading-relaxed text-[#4f645d]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
