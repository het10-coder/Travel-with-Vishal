import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Instagram, MessageCircle, ShieldCheck, Star } from 'lucide-react';
import { SITE_CONFIG, TESTIMONIALS, TestimonialItem } from '../../config/siteConfig';
import { buildGeneralInquiryMessage, getWhatsAppUrl } from '../../utils/whatsapp';
import { fetchApprovedTestimonials } from '../../lib/supabase';
import { EASE_PREMIUM, SectionEyebrow, SectionReveal, TextReveal } from '../motion/MotionPrimitives';

const SLOTS = [
  {
    tag: 'Sample Review • Airport Transfer',
    title:
      '“Smooth, punctual pickup from Silvassa to Mumbai Airport in a clean AC sedan. The fixed fare was completely clear upfront.”',
    body: 'Sample Passenger (replace with real review) • Silvassa ↔ Mumbai Airport • Swift Dzire',
  },
];

export const Testimonials: React.FC = () => {
  const [items, setItems] = useState<TestimonialItem[]>(TESTIMONIALS);
  const real = items.length > 0;
  const total = real ? items.length : SLOTS.length;
  const [idx, setIdx] = useState(0);
  const href = getWhatsAppUrl(buildGeneralInquiryMessage(`Feedback for ${SITE_CONFIG.brandName}`)) ?? '#home';

  useEffect(() => {
    let active = true;
    void fetchApprovedTestimonials().then((remote) => {
      if (active && remote.length > 0) {
        setItems(remote);
        setIdx(0);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setIdx((p) => (p + 1) % total), 5600);
    return () => window.clearInterval(id);
  }, [total]);

  const current = items[idx];
  const starCount = current?.rating ?? 5;

  return (
    <section id="testimonials" className="bg-[#f4f1ea] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <SectionReveal><SectionEyebrow>Testimonials</SectionEyebrow></SectionReveal>
        <TextReveal text="What Our Clients Say." className="font-editorial mt-4 text-3xl font-bold text-[#0c211c] sm:text-4xl lg:text-5xl" />

        <div className="ivory-card mt-8 rounded-3xl p-7 text-left sm:p-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: EASE_PREMIUM }}
            >
              {real ? (
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex items-center gap-1" aria-label={`${starCount} out of 5 stars`}>
                      {Array.from({ length: starCount }).map((_, s) => (
                        <Star
                          key={s}
                          className="h-4 w-4 fill-[#d99b26] text-[#d99b26]"
                          aria-hidden="true"
                        />
                      ))}
                      <span className="ml-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#184237]">
                        {starCount}.0 / 5
                      </span>
                    </div>
                    <p className="font-editorial mt-3 text-xl font-semibold leading-snug text-[#0c211c] sm:text-2xl">
                      “{current.quote}”
                    </p>
                    <p className="mt-3 text-sm font-bold text-[#d95d39]">
                      {current.name} <span className="font-medium text-[#4f645d]">– {current.route}</span>
                    </p>
                  </div>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#112d26] px-4 py-2.5 text-xs font-bold text-[#f4f1ea] transition hover:bg-[#d95d39]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> Share Review
                  </a>
                </div>
              ) : (
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#184237]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#d95d39]" /> {SLOTS[idx].tag}
                    </span>
                    <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#112d26]">{SLOTS[idx].title}</h3>
                    <p className="mt-1 text-sm text-[#4f645d]">{SLOTS[idx].body}</p>
                  </div>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#112d26] px-4 py-2.5 text-xs font-bold text-[#f4f1ea] hover:bg-[#d95d39]">
                    <MessageCircle className="h-3.5 w-3.5" /> Share Review
                  </a>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-5 flex items-center justify-center gap-3">
          <button type="button" onClick={() => setIdx((p) => (p - 1 + total) % total)} aria-label="Previous" className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#112d26]/15 bg-[#fffdf9] text-[#112d26] hover:border-[#d95d39]"><ChevronLeft className="h-4 w-4" /></button>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: total }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`View review ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-2 rounded-full transition-all duration-300 ${i === idx ? 'w-6 bg-[#d95d39]' : 'w-2 bg-[#112d26]/20'}`}
              />
            ))}
          </div>
          <button type="button" onClick={() => setIdx((p) => (p + 1) % total)} aria-label="Next" className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#112d26]/15 bg-[#fffdf9] text-[#112d26] hover:border-[#d95d39]"><ChevronRight className="h-4 w-4" /></button>
        </div>

        {/* Instagram Profile Follow Card */}
        <a
          href={SITE_CONFIG.socialLinks.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="ivory-card ivory-card-hover group mx-auto mt-8 flex max-w-2xl flex-col items-center justify-between gap-4 rounded-2xl border border-[#c29b57]/35 px-5 py-4 text-left sm:flex-row sm:px-6"
        >
          <div className="flex items-center gap-3.5">
            <span
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white shadow-md"
              style={{
                background:
                  'linear-gradient(135deg, #f58529 0%, #dd2a7b 50%, #8134af 100%)',
              }}
            >
              <Instagram className="h-5 w-5" />
            </span>
            <div>
              <p className="font-editorial text-base font-bold text-[#0c211c] sm:text-lg">
                @travelwithvishal62
              </p>
              <p className="text-xs font-medium text-[#4f645d]">
                Follow Travel with Vishal on Instagram for trips, fleet photos &amp; yatra updates.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#112d26] px-4 py-2.5 text-xs font-extrabold text-[#f4f1ea] transition group-hover:bg-[#d95d39]">
            Follow <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </section>
  );
};
