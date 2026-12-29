import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildGeneralInquiryMessage, getWhatsAppUrl } from '../../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const waHref = getWhatsAppUrl(buildGeneralInquiryMessage('Quick Cab Enquiry')) ?? '#home';

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 620);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-7 sm:right-7"
        >
          <span className="hidden rounded-full border border-[#c29b57]/40 bg-[#112d26] px-3.5 py-2 text-xs font-semibold text-[#e2c896] shadow-lg md:inline-flex">
            WhatsApp Enquiry
          </span>
          <motion.a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            aria-label="WhatsApp Travel with Vishal"
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#fffdf9] bg-[#d95d39] text-white shadow-[0_14px_28px_-8px_rgba(217,93,57,0.75)] sm:h-14 sm:w-14"
          >
            <MessageCircle className="h-6 w-6" />
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
