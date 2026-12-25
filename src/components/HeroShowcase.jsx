import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { imgUrl } from '../data/clinicData';
import TiltCard from './TiltCard';

const HERO_SPACES = [
  {
    id: 'lounge',
    tab: 'Sage Lounge',
    badge: 'Calm Boutique Entry',
    title: 'Signature Eucalyptus & Gold Reception',
    desc: 'Zero hospital vibe. Warm lighting & calm check-in praised by 31+ five-star patients.',
    image: imgUrl('reception-lounge.jpg'),
    service: 'General Dental Checkup & Scaling',
  },
  {
    id: 'dental',
    tab: 'Dental Suite',
    badge: 'Painless First',
    title: 'Single-Visit RCT & LED Whitening Bay',
    desc: 'Gentle endodontics, Zirconia crowns & in-clinic ₹3,000 LED whitening.',
    image: imgUrl('dental-suite.jpg'),
    service: 'LED Teeth Whitening (₹3,000 Offer)',
  },
  {
    id: 'skin',
    tab: 'Skin & Laser',
    badge: 'Glass Skin Lab',
    title: 'HydraFacial, Q-Switch & Hair PRP Suite',
    desc: 'Doctor-administered skin rejuvenation, peels, full-body laser & hair regrowth.',
    image: imgUrl('skin-suite.jpg'),
    service: 'Signature HydraFacial / Medifacial',
  },
];

export default function HeroShowcase({ onBookService }) {
  const [activeId, setActiveId] = useState('lounge');
  const activeSpace = HERO_SPACES.find((s) => s.id === activeId) || HERO_SPACES[0];

  return (
    <TiltCard className="glass-gold rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden relative shadow-2xl">
      {/* Main Real-Clinic Visual */}
      <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] xl:aspect-[4/3] w-full overflow-hidden bg-[#0a1410]">
        {HERO_SPACES.map((space) => (
          <img
            key={space.id}
            src={space.image}
            alt={space.title}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-500 ${
              space.id === activeId ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
          />
        ))}

        {/* Editorial Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#070c0a] via-[#070c0a]/25 to-black/45" />

        {/* Top Bar: Trust & Hours */}
        <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-[#e4c15a]/35">
            <Star className="w-3.5 h-3.5 fill-[#e4c15a] text-[#e4c15a] shrink-0" />
            <span className="text-[11px] sm:text-xs font-bold text-[#f8e7a8]">
              4.9★ Google Rated
            </span>
            <span className="hidden xs:inline text-[11px] text-[#a6b7ae]">• 32 Reviews</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-mono-tech text-[#d6e2dc]">
            <Clock className="w-3 h-3 text-emerald-400 shrink-0" />
            <span>Mon–Sat 10a–9p</span>
          </div>
        </div>

        {/* Bottom Caption Overlay */}
        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono-tech uppercase tracking-wider bg-[#e83e8c]/25 text-[#ff99ca] border border-[#e83e8c]/40 backdrop-blur-md">
              <Sparkles className="w-3 h-3" /> {activeSpace.badge}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-mono-tech bg-black/55 text-[#c6d6ce] border border-white/10 backdrop-blur-md">
              <ShieldCheck className="w-3 h-3 text-emerald-400" /> Actual Clinic Photo
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
            <div className="min-w-0">
              <h2 className="text-base sm:text-xl font-extrabold text-white leading-snug">
                {activeSpace.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#c6d6ce] line-clamp-2 mt-0.5">
                {activeSpace.desc}
              </p>
            </div>
            <button
              onClick={() => onBookService(activeSpace.service)}
              className="shrink-0 self-start sm:self-end px-3.5 py-2 rounded-xl bg-white/12 hover:bg-[#e4c15a] hover:text-[#070c0a] text-xs font-bold text-white border border-white/20 backdrop-blur-md inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              Book Suite <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Space Switcher + Verified Clinic Signals */}
      <div className="bg-[#09120e]/95 border-t border-white/10 p-3 sm:p-4 space-y-3">
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {HERO_SPACES.map((space) => {
            const isActive = space.id === activeId;
            return (
              <button
                key={space.id}
                onClick={() => setActiveId(space.id)}
                className={`px-2 py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition cursor-pointer text-center truncate ${
                  isActive
                    ? 'bg-[#e4c15a] text-[#070c0a] shadow-md shadow-[#e4c15a]/25'
                    : 'bg-white/5 text-[#a6b7ae] hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {space.tab}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#8fa89b] pt-0.5">
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> Painless Procedure (10+ Reviews)
          </span>
          <span className="inline-flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#e4c15a] shrink-0" /> Practicing Since 2010
          </span>
        </div>
      </div>
    </TiltCard>
  );
}
