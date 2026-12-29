import React from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FLEET_VEHICLES, SITE_CONFIG } from '../../config/siteConfig';
import { BrandLogoMark } from '../motion/MotionPrimitives';
import { buildGeneralInquiryMessage, getWhatsAppUrl } from '../../utils/whatsapp';

export const Footer: React.FC<{ onSelectVehicle: (id: string) => void }> = ({ onSelectVehicle }) => {
  const waHref = getWhatsAppUrl(buildGeneralInquiryMessage('Cab Availability')) ?? '#home';
  return (
    <footer className="bg-[#0d251f] pt-16 pb-28 text-[#dce5e1] sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#c29b57]/30 bg-white/[0.04] p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#e2c896]">Ready When You Are</p>
            <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-[#fffdf9] sm:text-3xl">
              Travel with {SITE_CONFIG.brandName}
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#home" className="inline-flex items-center gap-1.5 rounded-xl bg-[#f4f1ea] px-5 py-3 text-sm font-bold text-[#112d26] hover:bg-[#e2c896]">
              Reserve Ride <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#d95d39] px-5 py-3 text-sm font-bold text-white hover:bg-[#c54d2b]">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <BrandLogoMark className="h-12 w-12" onDark />
              <span className="font-editorial text-lg font-semibold text-[#fffdf9]">{SITE_CONFIG.brandName}</span>
            </a>
            <p className="mt-4 text-xs leading-relaxed text-[#b5c7c0]">Your Journey. Our Priority.</p>
          </div>
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e2c896]">Links</h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              {['home:Reserve', 'fleet:Fleet', 'pricing:Fares', 'airport-transfers:Airports', 'faq:FAQ'].map((s) => {
                const [id, lbl] = s.split(':');
                return (
                  <li key={id}><a href={`#${id}`} className="hover:text-[#e2c896]">{lbl}</a></li>
                );
              })}
            </ul>
          </div>
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e2c896]">Fleet</h4>
            <ul className="mt-4 space-y-2.5 text-xs">
              {FLEET_VEHICLES.map((v) => (
                <li key={v.id}>
                  <a href="#home" onClick={() => onSelectVehicle(v.id)} className="flex justify-between hover:text-[#e2c896]">
                    <span>{v.name}</span>
                    <span className="font-sans font-extrabold tabular-nums text-[#e2c896]">₹{v.ratePerKm}/km</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3 text-xs font-semibold">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#e2c896]">Contact</h4>
            <p className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 shrink-0 text-[#d95d39]" />
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="hover:text-[#e2c896]">
                WhatsApp: {SITE_CONFIG.whatsappDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#e2c896]" />
              <a href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, '')}`} className="hover:text-[#e2c896]">
                Call: {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#e2c896]" />
              <a href={`tel:${SITE_CONFIG.secondaryPhoneDisplay.replace(/\s+/g, '')}`} className="hover:text-[#e2c896]">
                Call: {SITE_CONFIG.secondaryPhoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0 text-[#e2c896]" /> {SITE_CONFIG.emailDisplay}</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0 text-[#e2c896]" /> {SITE_CONFIG.officeLocationDisplay}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-7 text-[11px] text-[#9eb5ad] sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}</p>
          <p>Airport pickup parking extra • Drop includes toll &amp; driver</p>
        </div>
      </div>
    </footer>
  );
};
