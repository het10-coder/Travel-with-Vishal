import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { buildGeneralInquiryMessage, getWhatsAppUrl } from '../../utils/whatsapp';

export const ContactSection: React.FC = () => {
  const waHref = getWhatsAppUrl(buildGeneralInquiryMessage('General Enquiry')) ?? '#home';
  return (
    <section id="contact" className="bg-[#f4f1ea] py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center lg:flex-row lg:px-8 lg:text-left">
        <div>
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#d95d39]">
            WhatsApp &amp; Calling
          </p>
          <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
              className="font-editorial text-2xl font-bold text-[#0c211c] hover:text-[#d95d39]"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
            <span className="hidden text-[#c29b57] sm:inline">•</span>
            <a
              href={`tel:${SITE_CONFIG.secondaryPhoneDisplay.replace(/\s+/g, '')}`}
              className="font-editorial text-2xl font-bold text-[#0c211c] hover:text-[#d95d39]"
            >
              {SITE_CONFIG.secondaryPhoneDisplay}
            </a>
          </div>
          <p className="mt-1 text-xs font-bold text-[#3e524c]">
            WhatsApp: {SITE_CONFIG.whatsappDisplay} &nbsp;|&nbsp; Call: {SITE_CONFIG.phoneDisplay} &amp; {SITE_CONFIG.secondaryPhoneDisplay}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2.5 lg:justify-end">
          <a
            href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-2 rounded-xl border border-[#112d26]/20 bg-[#fffdf9] px-4 py-3 text-xs font-extrabold text-[#112d26] transition hover:border-[#d95d39]"
          >
            <Phone className="h-4 w-4 text-[#184237]" /> Call {SITE_CONFIG.phoneDisplay}
          </a>
          <a
            href={`tel:${SITE_CONFIG.secondaryPhoneDisplay.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-2 rounded-xl border border-[#112d26]/20 bg-[#fffdf9] px-4 py-3 text-xs font-extrabold text-[#112d26] transition hover:border-[#d95d39]"
          >
            <Phone className="h-4 w-4 text-[#184237]" /> Call {SITE_CONFIG.secondaryPhoneDisplay}
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#d95d39] px-5 py-3 text-xs font-extrabold text-white transition hover:bg-[#b84423]"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Enquiry
          </a>
        </div>
      </div>
    </section>
  );
};
