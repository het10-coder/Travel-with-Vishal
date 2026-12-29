import React, { useEffect, useMemo, useState } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  Car,
  Clock,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Phone,
  Plus,
  User,
  Users,
} from 'lucide-react';
import {
  AIRPORT_FARE_ROUTES,
  FLEET_VEHICLES,
  SITE_CONFIG,
  formatINR,
} from '../../config/siteConfig';
import { TripType, buildBookingMessage, getWhatsAppUrl } from '../../utils/whatsapp';
import { submitBookingEnquiry } from '../../lib/supabase';
import { EASE_PREMIUM, MagneticButton } from '../motion/MotionPrimitives';

export interface TopBookingPreset {
  vehicleId?: string;
  pickup?: string;
  destination?: string;
  notes?: string;
  tripType?: TripType;
  nonce: number;
}

interface HeroProps {
  ready: boolean;
  preset: TopBookingPreset | null;
  onShowPreview: (message: string, title: string) => void;
}

interface FormErrors {
  pickup?: string;
  destination?: string;
  date?: string;
  customerName?: string;
  mobile?: string;
}

const getTodayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export const Hero: React.FC<HeroProps> = ({ ready, preset, onShowPreview }) => {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('09:00');
  const [tripType, setTripType] = useState<TripType>('One-way');
  const [passengers, setPassengers] = useState(2);
  const [vehicleId, setVehicleId] = useState(FLEET_VEHICLES[0].id);
  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const formControls = useAnimationControls();

  useEffect(() => {
    if (!preset) return;
    if (preset.vehicleId) {
      setVehicleId(preset.vehicleId);
      const v = FLEET_VEHICLES.find((item) => item.id === preset.vehicleId);
      if (v && passengers > v.seating) setPassengers(v.seating);
    }
    if (preset.pickup !== undefined) setPickup(preset.pickup);
    if (preset.destination !== undefined) setDestination(preset.destination);
    if (preset.notes !== undefined) setNotes(preset.notes);
    if (preset.tripType) setTripType(preset.tripType);
    setErrors({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset?.nonce]);

  const selectedVehicle = useMemo(
    () => FLEET_VEHICLES.find((v) => v.id === vehicleId) ?? FLEET_VEHICLES[0],
    [vehicleId]
  );

  const airportMatch = useMemo(() => {
    const combo = `${pickup} ${destination}`.toLowerCase();
    const hasHub = combo.includes('silvassa') || combo.includes('vapi');
    if (!hasHub || !selectedVehicle.airportFareGroup || tripType !== 'One-way') return null;
    const isMumbai = combo.includes('mumbai');
    const isSurat = combo.includes('surat');
    if (!isMumbai && !isSurat) return null;
    const route = AIRPORT_FARE_ROUTES.find((r) =>
      isMumbai ? r.id === 'mumbai-airport' : r.id === 'surat-airport'
    );
    const fareRow = route?.fares.find((f) => f.vehicleIds.includes(selectedVehicle.id));
    return route && fareRow ? { title: route.title, price: fareRow.price } : null;
  }, [pickup, destination, selectedVehicle, tripType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: FormErrors = {};
    if (pickup.trim().length < 2) next.pickup = 'Required';
    if (destination.trim().length < 2) next.destination = 'Required';
    if (!date) next.date = 'Required';
    if (customerName.trim().length < 2) next.customerName = 'Required';
    const digits = mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) next.mobile = '10 digits';
    setErrors(next);

    if (Object.keys(next).length > 0) {
      formControls.start({ x: [0, -7, 7, -4, 4, 0], transition: { duration: 0.34 } });
      return;
    }

    const msg = buildBookingMessage({
      pickup: pickup.trim(),
      destination: destination.trim(),
      date,
      time,
      tripType,
      passengers,
      vehicleName: selectedVehicle.name,
      vehicleRateLabel: `${selectedVehicle.seatingLabel} • ₹${selectedVehicle.ratePerKm}/km`,
      customerName: customerName.trim(),
      mobile: mobile.trim(),
      notes,
      fixedFareHint: airportMatch
        ? `${formatINR(airportMatch.price)} one-way (${airportMatch.title}; pickup parking extra, drop includes toll & driver)`
        : undefined,
    });
    const url = getWhatsAppUrl(msg);
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
    onShowPreview(msg, 'WhatsApp Enquiry Ready');

    void submitBookingEnquiry({
      trip_type: tripType,
      pickup_location: pickup.trim(),
      destination: destination.trim(),
      travel_date: date,
      pickup_time: time,
      passengers,
      vehicle_id: selectedVehicle.id,
      vehicle_name: selectedVehicle.name,
      rate_per_km: selectedVehicle.ratePerKm,
      customer_name: customerName.trim(),
      customer_mobile: mobile.trim(),
      notes: notes.trim() || undefined,
      fixed_fare_hint: airportMatch
        ? `${formatINR(airportMatch.price)} one-way (${airportMatch.title})`
        : undefined,
      source: 'react-website',
    });
  };

  const inputCls = (err: boolean) =>
    `ticket-input w-full rounded-xl border bg-white/[0.07] py-2.5 pl-9 pr-3 text-sm text-[#fffdf9] placeholder-[#b9cbc5]/60 outline-none transition focus:bg-white/[0.12] ${
      err
        ? 'border-[#ff8f70] focus:border-[#ff8f70]'
        : 'border-[#e2c896]/25 focus:border-[#e2c896]'
    }`;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#f4f1ea] pt-24 pb-12 sm:pt-28 lg:pt-30 lg:pb-16"
    >
      {/* REAL LIVE-MOTION MUMBAI HIGHWAY BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/images/mumbai-highway.jpg"
          alt="Real sunlit Mumbai Bandra-Worli Sea Link highway with cars moving across the lanes"
          fetchPriority="high"
          className="anim-highway-live h-full w-full object-cover object-center"
        />
        {/* Warm editorial gradient scrim preserving real highway cars & Sea Link visibility while ensuring bold text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f4f1ea]/92 via-[#f4f1ea]/72 to-[#0c211c]/28 sm:via-[#f4f1ea]/60 lg:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#f4f1ea]/90 via-transparent to-[#f4f1ea]/45" />
        {/* Subtle live highway sunlight streak */}
        <div className="anim-speed-streak absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* LEFT: Compact, Editorial High-Impact Intro */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.55, ease: EASE_PREMIUM }}
              className="inline-flex items-center gap-2 rounded-full border border-[#112d26]/15 bg-[#fffdf9] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#184237] shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#d95d39]" />
              {SITE_CONFIG.brandName}
            </motion.div>

            <h1 className="font-editorial mt-5 text-[2.85rem] font-bold leading-[1.12] tracking-[-0.015em] text-[#0c211c] sm:text-5xl lg:text-[4.15rem]">
              <span className="block overflow-hidden pt-[0.04em] pb-[0.36em] pr-2 -mb-[0.28em]">
                <motion.span
                  className="inline-block pb-[0.36em] -mb-[0.36em] font-bold"
                  initial={{ y: '108%', opacity: 0 }}
                  animate={ready ? { y: '0%', opacity: 1 } : undefined}
                  transition={{ duration: 0.7, delay: 0.08, ease: EASE_PREMIUM }}
                >
                  Your Journey.
                </motion.span>
              </span>
              <span className="block overflow-hidden pt-[0.04em] pb-[0.36em] pr-2 -mb-[0.28em]">
                <motion.span
                  className="text-sunset-gradient inline-block pb-[0.36em] pr-1 -mb-[0.36em] font-bold"
                  initial={{ y: '108%', opacity: 0 }}
                  animate={ready ? { y: '0%', opacity: 1 } : undefined}
                  transition={{ duration: 0.7, delay: 0.2, ease: EASE_PREMIUM }}
                >
                  Our Priority.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: 0.3, ease: EASE_PREMIUM }}
              className="mt-4 max-w-md text-[15px] font-semibold leading-relaxed text-[#183830]"
            >
              Comfortable <strong>AC cabs</strong>, fixed <strong>Mumbai &amp; Surat Airport</strong> transfers, and <strong>17-seater group vans</strong>—booked easily on <strong>WhatsApp</strong>.
            </motion.p>

            {/* Clean 2-Row Quick Metrics & Direct Call Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.6, delay: 0.38, ease: EASE_PREMIUM }}
              className="mt-6 w-fit max-w-full rounded-2xl border border-[#112d26]/15 bg-[#fffdf9]/95 px-4 py-3 text-xs font-extrabold text-[#0c211c] shadow-sm backdrop-blur-md"
            >
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  <span className="font-mono text-base font-extrabold text-[#d95d39]">₹11/km</span> Onwards
                </span>
                <span className="h-3.5 w-px bg-[#112d26]/20" />
                <span className="whitespace-nowrap">4–17 Seater AC</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#112d26]/10 pt-2 text-[11px] font-bold text-[#183830]">
                <span className="whitespace-nowrap uppercase tracking-wider text-[#d95d39]">Call</span>
                <a
                  href={`tel:${SITE_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
                  className="whitespace-nowrap font-mono font-extrabold text-[#0c211c] hover:text-[#d95d39]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <span className="text-[#c29b57]">•</span>
                <a
                  href={`tel:${SITE_CONFIG.secondaryPhoneDisplay.replace(/\s+/g, '')}`}
                  className="whitespace-nowrap font-mono font-extrabold text-[#0c211c] hover:text-[#d95d39]"
                >
                  {SITE_CONFIG.secondaryPhoneDisplay}
                </a>
              </div>
            </motion.div>

            {/* Live Corridor Tag */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={ready ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.62, delay: 0.46, ease: EASE_PREMIUM }}
              className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[#c29b57]/50 bg-[#0c211c]/90 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e2c896] shadow-md backdrop-blur-md"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#d95d39]" />
              Silvassa • Vapi • Mumbai • Surat
            </motion.div>
          </div>

          {/* RIGHT: Forest Racing-Green "Boarding Pass" Reserve Your Ride Ticket */}
          <motion.div
            id="reserve"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.72, delay: 0.2, ease: EASE_PREMIUM }}
            className="lg:col-span-7"
          >
            <motion.form
              onSubmit={handleSubmit}
              noValidate
              animate={formControls}
              className="forest-ticket relative overflow-hidden rounded-[2rem] p-5 text-[#f4f1ea] sm:p-7"
            >
              {/* Subtle champagne radial highlight */}
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-[#c29b57]/15 blur-3xl"
                aria-hidden="true"
              />

              {/* Boarding Pass Header */}
              <div className="relative mb-5 flex flex-col gap-3 border-b border-dashed border-[#e2c896]/30 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="space-y-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#e2c896]">
                    <p className="whitespace-nowrap">WhatsApp: {SITE_CONFIG.whatsappDisplay}</p>
                    <p className="whitespace-nowrap text-[#dce5e1]">
                      Call: {SITE_CONFIG.phoneDisplay} • {SITE_CONFIG.secondaryPhoneDisplay}
                    </p>
                  </div>
                  <h2 className="font-editorial mt-1.5 text-2xl font-semibold text-[#fffdf9] sm:text-[1.75rem]">
                    Reserve Your Ride
                  </h2>
                </div>

                <div
                  className="inline-flex w-fit shrink-0 rounded-xl border border-[#e2c896]/25 bg-black/25 p-1"
                  role="radiogroup"
                  aria-label="Trip type"
                >
                  {(['One-way', 'Round trip'] as TripType[]).map((type) => {
                    const active = tripType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setTripType(type)}
                        className={`relative whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                          active ? 'text-[#0c211c]' : 'text-[#dce5e1] hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="ticket-trip-pill"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-[#e2c896]"
                          />
                        )}
                        <span className="relative z-10">{type}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ticket Fields */}
              <div className="relative grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="tk-pickup" className="mb-1 flex justify-between text-[11px] font-medium text-[#e2c896]">
                    <span>From *</span>
                    {errors.pickup && <span className="text-[#ff9c80]">{errors.pickup}</span>}
                  </label>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#e2c896]" />
                    <input
                      id="tk-pickup"
                      type="text"
                      value={pickup}
                      onChange={(e) => {
                        setPickup(e.target.value);
                        if (errors.pickup) setErrors((p) => ({ ...p, pickup: undefined }));
                      }}
                      placeholder="Silvassa / Vapi"
                      className={inputCls(Boolean(errors.pickup))}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="tk-dest" className="mb-1 flex justify-between text-[11px] font-medium text-[#e2c896]">
                    <span>To *</span>
                    {errors.destination && <span className="text-[#ff9c80]">{errors.destination}</span>}
                  </label>
                  <div className="relative">
                    <Navigation className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#d95d39]" />
                    <input
                      id="tk-dest"
                      type="text"
                      value={destination}
                      onChange={(e) => {
                        setDestination(e.target.value);
                        if (errors.destination) setErrors((p) => ({ ...p, destination: undefined }));
                      }}
                      placeholder="Mumbai / Surat Airport"
                      className={inputCls(Boolean(errors.destination))}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="tk-date" className="mb-1 flex justify-between text-[11px] font-medium text-[#e2c896]">
                    <span>Date *</span>
                    {errors.date && <span className="text-[#ff9c80]">{errors.date}</span>}
                  </label>
                  <div className="relative">
                    <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#e2c896]" />
                    <input
                      id="tk-date"
                      type="date"
                      min={getTodayISO()}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (errors.date) setErrors((p) => ({ ...p, date: undefined }));
                      }}
                      className={inputCls(Boolean(errors.date))}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="tk-time" className="mb-1 block text-[11px] font-medium text-[#e2c896]">
                    Pickup Time
                  </label>
                  <div className="relative">
                    <Clock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#e2c896]" />
                    <input
                      id="tk-time"
                      type="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className={inputCls(false)}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="tk-vehicle" className="mb-1 block text-[11px] font-medium text-[#e2c896]">
                    Vehicle
                  </label>
                  <div className="relative">
                    <Car className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#e2c896]" />
                    <select
                      id="tk-vehicle"
                      value={vehicleId}
                      onChange={(e) => setVehicleId(e.target.value)}
                      className={`${inputCls(false)} cursor-pointer`}
                    >
                      {FLEET_VEHICLES.map((v) => (
                        <option key={v.id} value={v.id} className="bg-[#0d251f] text-[#fffdf9]">
                          {v.name} — ₹{v.ratePerKm}/km ({v.seating}S)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-medium text-[#e2c896]">
                    Passengers
                  </label>
                  <div className="flex items-center justify-between rounded-xl border border-[#e2c896]/25 bg-white/[0.07] px-3 py-1.5">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#fffdf9]">
                      <Users className="h-4 w-4 text-[#e2c896]" />
                      <span className="font-mono">{passengers}</span> / {selectedVehicle.seating}
                    </span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                        aria-label="Decrease passengers"
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#e2c896]/30 bg-black/20 text-[#fffdf9] hover:bg-[#e2c896] hover:text-[#0c211c]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPassengers((p) => Math.min(17, p + 1))}
                        aria-label="Increase passengers"
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#e2c896]/30 bg-black/20 text-[#fffdf9] hover:bg-[#e2c896] hover:text-[#0c211c]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="tk-name" className="mb-1 flex justify-between text-[11px] font-medium text-[#e2c896]">
                    <span>Name *</span>
                    {errors.customerName && <span className="text-[#ff9c80]">{errors.customerName}</span>}
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#e2c896]" />
                    <input
                      id="tk-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (errors.customerName) setErrors((p) => ({ ...p, customerName: undefined }));
                      }}
                      placeholder="Your name"
                      className={inputCls(Boolean(errors.customerName))}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="tk-mobile" className="mb-1 flex justify-between text-[11px] font-medium text-[#e2c896]">
                    <span>Mobile *</span>
                    {errors.mobile && (
                      <span className="inline-flex items-center gap-0.5 text-[#ff9c80]">
                        <AlertCircle className="h-3 w-3" /> {errors.mobile}
                      </span>
                    )}
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#e2c896]" />
                    <input
                      id="tk-mobile"
                      type="tel"
                      value={mobile}
                      onChange={(e) => {
                        setMobile(e.target.value);
                        if (errors.mobile) setErrors((p) => ({ ...p, mobile: undefined }));
                      }}
                      placeholder="10-digit number"
                      className={inputCls(Boolean(errors.mobile))}
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <input
                    id="tk-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Optional note (flight no., extra luggage, 8h/80km local duty...)"
                    className="w-full rounded-xl border border-[#e2c896]/20 bg-white/[0.06] px-3.5 py-2.5 text-sm text-[#fffdf9] placeholder-[#b9cbc5]/55 outline-none transition focus:border-[#e2c896] focus:bg-white/[0.11]"
                  />
                </div>
              </div>

              {airportMatch && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e2c896]/45 bg-[#e2c896]/15 px-3.5 py-2 text-xs text-[#fffdf9]"
                >
                  <span>
                    <strong className="text-[#e2c896]">Fixed Airport Fare:</strong> {airportMatch.title}
                  </span>
                  <span className="font-mono text-base font-bold text-[#e2c896]">
                    {formatINR(airportMatch.price)}
                  </span>
                </motion.div>
              )}

              {/* Boarding-pass tear divider */}
              <div className="relative my-5 flex items-center" aria-hidden="true">
                <span className="-ml-8 h-5 w-5 rounded-full bg-[#0d251f]/65 ring-1 ring-[#e2c896]/25" />
                <span className="h-px flex-1 border-t border-dashed border-[#e2c896]/40" />
                <span className="-mr-8 h-5 w-5 rounded-full bg-[#0d251f]/65 ring-1 ring-[#e2c896]/25" />
              </div>

              {/* Ticket Footer CTA */}
              <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedVehicle.image}
                    alt={selectedVehicle.name}
                    style={{ objectPosition: selectedVehicle.thumbPosition ?? '50% 55%' }}
                    className="h-10 w-16 rounded-lg border border-[#e2c896]/30 object-cover"
                  />
                  <div className="leading-tight">
                    <p className="text-xs font-bold text-[#fffdf9]">{selectedVehicle.name}</p>
                    <p className="font-mono text-[11px] text-[#e2c896]">
                      ₹{selectedVehicle.ratePerKm}/km • {selectedVehicle.seatingLabel}
                    </p>
                  </div>
                </div>

                <MagneticButton
                  type="submit"
                  className="btn-sheen inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#d95d39] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(217,93,57,0.7)] transition hover:bg-[#c54d2b] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  Book on WhatsApp
                </MagneticButton>
              </div>
            </motion.form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
