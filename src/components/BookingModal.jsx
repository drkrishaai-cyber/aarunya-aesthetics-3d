import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, MessageCircle, Phone, Sparkles, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const SERVICE_OPTIONS = [
  'LED Teeth Whitening (₹3,000 Offer)',
  'Painless Root Canal (RCT)',
  'Signature HydraFacial / Medifacial',
  'Dental Implants / Zirconia Crown',
  'Full Body Laser Hair Removal',
  'Hair PRP / Regrowth Consult',
  'Aligners / Braces / Smile Design',
  'Acne, Pigmentation or Chemical Peel',
  'General Dental Checkup & Scaling',
];

export default function BookingModal({ isOpen, onClose, preselectedService }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService || SERVICE_OPTIONS[0]);
  const [daySlot, setDaySlot] = useState('This Week (Mon–Sat)');
  const [timeSlot, setTimeSlot] = useState('Evening (5:00 PM – 9:00 PM)');

  React.useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  if (!isOpen) return null;

  const buildWhatsAppUrl = () => {
    const msg = [
      `Hi Aarunya Aesthetics! 👋`,
      `I'd like to book an appointment:`,
      `• Treatment: ${service}`,
      `• Preferred Day: ${daySlot}`,
      `• Time Window: ${timeSlot}`,
      name ? `• Name: ${name}` : null,
      phone ? `• Phone: ${phone}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${CLINIC_INFO.phonePrimaryRaw}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="glass-gold rounded-3xl max-w-lg w-full p-5 sm:p-8 relative max-h-[90dvh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/15 text-[#a6b7ae] hover:text-white transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono-tech uppercase tracking-wider bg-[#e83e8c]/20 text-[#ff8ac0] border border-[#e83e8c]/35 mb-3">
          <Sparkles className="w-3.5 h-3.5" /> Zero-Wait Instant Booking
        </div>
        <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
          Lock Your <span className="text-gold-grad">Glow Slot</span>
        </h3>
        <p className="text-sm text-[#a6b7ae] mt-1">
          Kandivali West • Mon–Sat 10 AM – 9 PM (Sun by Appointment)
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#8fa89b] mb-1.5">
              Select Treatment
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-xl bg-[#0a1410] border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-white focus:outline-none focus:border-[#e4c15a]"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
              {!SERVICE_OPTIONS.includes(service) && <option value={service}>{service}</option>}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#8fa89b] mb-1.5">
                Preferred Day
              </label>
              <select
                value={daySlot}
                onChange={(e) => setDaySlot(e.target.value)}
                className="w-full rounded-xl bg-[#0a1410] border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-white focus:outline-none focus:border-[#e4c15a]"
              >
                <option>Today / Tomorrow</option>
                <option>This Week (Mon–Sat)</option>
                <option>Saturday Slot</option>
                <option>Sunday (By Appointment)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#8fa89b] mb-1.5">
                Time Window
              </label>
              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full rounded-xl bg-[#0a1410] border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-white focus:outline-none focus:border-[#e4c15a]"
              >
                <option>Morning (10:00 AM – 1:00 PM)</option>
                <option>Afternoon (1:00 PM – 5:00 PM)</option>
                <option>Evening (5:00 PM – 9:00 PM)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#8fa89b] mb-1.5">
                Your Name (Optional)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aayushi Shah"
                className="w-full rounded-xl bg-[#0a1410] border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#e4c15a]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#8fa89b] mb-1.5">
                Mobile Number (Optional)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-xl bg-[#0a1410] border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#e4c15a]"
              />
            </div>
          </div>

          <div className="pt-2 space-y-2.5">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="w-full cta-shimmer rounded-2xl py-3.5 px-5 flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <MessageCircle className="w-5 h-5" />
              Confirm Instant Slot on WhatsApp
            </a>

            <a
              href={CLINIC_INFO.bookingWidgetUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full rounded-2xl py-3 px-5 flex items-center justify-center gap-2 text-sm font-semibold bg-white/8 hover:bg-white/14 text-white border border-white/15 transition"
            >
              <Calendar className="w-4 h-4 text-[#e4c15a]" />
              Open Official Clinic Portal (MyDigitalClinic)
            </a>

            <div className="flex items-center justify-between pt-2 text-xs text-[#a6b7ae] border-t border-white/10">
              <a
                href={`tel:${CLINIC_INFO.phonePrimary.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 hover:text-[#f8e7a8] transition"
              >
                <Phone className="w-3.5 h-3.5 text-[#e4c15a]" /> {CLINIC_INFO.phonePrimary}
              </a>
              <span className="inline-flex items-center gap-1 text-[#8fa89b]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 4.9★ Rated Care
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
