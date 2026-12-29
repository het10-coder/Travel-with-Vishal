import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { EASE_PREMIUM } from '../motion/MotionPrimitives';

export const WhatsAppModal: React.FC<{ open: boolean; title: string; message: string; onClose: () => void }> = ({
  open,
  title,
  message,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const waUrl = getWhatsAppUrl(message);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="wa-ed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0c211c]/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: EASE_PREMIUM }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-[#c29b57]/40 bg-[#fffdf9] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#112d26] text-[#e2c896]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-editorial text-xl font-semibold text-[#112d26]">{title}</h3>
                  <p className="font-mono text-[11px] text-[#4f645d]">{SITE_CONFIG.whatsappDisplay}</p>
                </div>
              </div>
              <button type="button" onClick={onClose} aria-label="Close" className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#112d26]/15 text-[#112d26]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <pre className="mt-4 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-2xl border border-[#112d26]/10 bg-[#f4f1ea] p-4 font-mono text-xs leading-relaxed text-[#112d26]">
              {message}
            </pre>
            <p className="mt-3 text-xs text-[#4f645d]">
              Enquiry only—confirmed once {SITE_CONFIG.brandName} replies on WhatsApp.
            </p>
            <div className="mt-5 flex gap-2.5">
              <button type="button" onClick={handleCopy} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#112d26]/20 px-4 py-3 text-xs font-bold text-[#112d26] hover:bg-[#f4f1ea]">
                {copied ? <><Check className="h-4 w-4 text-[#184237]" /> Copied</> : <><Copy className="h-4 w-4" /> Copy</>}
              </button>
              {waUrl && (
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#d95d39] px-4 py-3 text-xs font-bold text-white hover:bg-[#c54d2b]">
                  Open WhatsApp <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
