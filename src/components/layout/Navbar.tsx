import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BrandLogoMark, EASE_PREMIUM, MagneticButton } from '../motion/MotionPrimitives';
import { SITE_CONFIG } from '../../config/siteConfig';
import { buildGeneralInquiryMessage, getWhatsAppUrl } from '../../utils/whatsapp';

const NAV_LINKS = [
  { id: 'home', label: 'Reserve' },
  { id: 'fleet', label: 'Fleet' },
  { id: 'pricing', label: 'Fares' },
  { id: 'airport-transfers', label: 'Airports' },
  { id: 'services', label: 'Services' },
  { id: 'faq', label: 'FAQ' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const waHref = getWhatsAppUrl(buildGeneralInquiryMessage('Cab Booking Inquiry')) ?? '#home';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveId(e.target.id)),
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    NAV_LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? 'py-2.5' : 'py-4'}`}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5 ${
              scrolled
                ? 'border border-[#112d26]/15 bg-[#fffdf9]/95 shadow-[0_14px_38px_-18px_rgba(17,45,38,0.28)] backdrop-blur-xl'
                : 'border border-[#112d26]/10 bg-[#fffdf9]/90 backdrop-blur-md'
            }`}
          >
            <a href="#home" className="group flex shrink-0 items-center gap-3">
              <BrandLogoMark className="h-12 w-12 transition-transform group-hover:scale-105" />
              <div className="leading-tight">
                <span className="font-editorial block whitespace-nowrap text-xl font-bold tracking-tight text-[#0c211c] sm:text-2xl xl:text-[1.65rem]">
                  {SITE_CONFIG.brandName}
                </span>
              </div>
            </a>

            <nav className="hidden items-center gap-1 lg:flex xl:gap-1.5">
              {NAV_LINKS.map((l) => {
                const active = activeId === l.id;
                return (
                  <a
                    key={l.id}
                    href={`#${l.id}`}
                    className={`relative rounded-xl px-3.5 py-2 text-sm font-extrabold tracking-tight transition xl:px-4 xl:text-[15px] ${
                      active ? 'text-[#0c211c]' : 'text-[#2f4941] hover:text-[#0c211c]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="twv-nav-editorial-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-xl bg-[#ebe5d8]"
                      />
                    )}
                    {l.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <div className="hidden sm:block">
                <MagneticButton
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-sheen inline-flex items-center gap-2 rounded-xl bg-[#112d26] px-5 py-2.5 text-sm font-extrabold text-[#f4f1ea] shadow-md transition hover:bg-[#d95d39] xl:text-[15px]"
                >
                  <MessageCircle className="h-4 w-4 text-[#e2c896]" />
                  WhatsApp
                </MagneticButton>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#112d26]/15 bg-[#f4f1ea] text-[#112d26] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mm-ed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex flex-col bg-[#f4f1ea] lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#112d26]/12 px-6 py-5">
              <span className="font-editorial text-xl font-semibold text-[#112d26]">
                {SITE_CONFIG.brandName}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#112d26]/15 bg-[#fffdf9] text-[#112d26]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2.5 px-6">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.35, ease: EASE_PREMIUM }}
                  className="font-editorial flex items-center justify-between rounded-2xl border border-[#112d26]/10 bg-[#fffdf9] px-5 py-4 text-xl font-semibold text-[#112d26]"
                >
                  {l.label}
                  <span className="text-[#d95d39]">↗</span>
                </motion.a>
              ))}
            </nav>
            <div className="border-t border-[#112d26]/12 p-6">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#d95d39] px-6 py-4 text-sm font-bold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp {SITE_CONFIG.whatsappDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
