import React, { useState } from 'react';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

const GOALS = [
  { id: 'smile', label: 'Brighter Smile', emoji: '✨' },
  { id: 'skin', label: 'Glass Skin Reset', emoji: '🫧' },
  { id: 'pain', label: 'Toothache / Root Canal', emoji: '🦷' },
  { id: 'hair', label: 'Hair & Laser Care', emoji: '⚡' },
];

const PRIORITIES = [
  { id: 'painless', label: '100% Painless & Calm' },
  { id: 'fast', label: 'Quick Single-Visit' },
  { id: 'event', label: 'Event / Wedding Ready' },
];

const RECOMMENDATIONS = {
  smile: {
    title: 'In-Clinic LED Teeth Whitening + Smile Polish',
    offer: 'Inaugural Drop: ₹3,000/- (worth ₹5,000/-)',
    doctor: 'Dr. Rashmika Pundekar',
    serviceName: 'LED Teeth Whitening (₹3,000 Offer)',
    note: '45-minute single-sitting shade boost with gentle sensitivity protection.',
  },
  skin: {
    title: 'Signature HydraFacial + Q-Switch Laser Toning',
    offer: 'Instant Zero-Downtime Glow',
    doctor: 'Dr. Rashmika Pundekar (Cosmetologist)',
    serviceName: 'Signature HydraFacial / Medifacial',
    note: 'Deep vortex extraction, medical serum infusion & pore refinement.',
  },
  pain: {
    title: 'Painless Single-Visit Root Canal + Zirconia Plan',
    offer: 'Praised in 10+ 5★ Google Reviews',
    doctor: 'Dr. Rushikesh Pundekar (BDS, MUHS)',
    serviceName: 'Painless Root Canal (RCT)',
    note: 'Clear root-cause diagnosis, gentle anesthesia, and zero-rush comfort.',
  },
  hair: {
    title: 'Hair PRP + Full-Body Laser Consultation',
    offer: 'Customized Indian Skin & Scalp Protocol',
    doctor: 'Dr. Rashmika Pundekar',
    serviceName: 'Hair PRP / Regrowth Consult',
    note: 'Doctor-led follicle stimulation and medical-grade hair-reduction planning.',
  },
};

export default function GlowQuiz({ onBookService }) {
  const [goal, setGoal] = useState('smile');
  const [priority, setPriority] = useState('painless');

  const rec = RECOMMENDATIONS[goal];

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="glass-gold rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-widest text-[#ff8ac0]">
              <Sparkles className="w-3.5 h-3.5" /> 15-Second Glow Match
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold mt-2">
              Not sure where to start? <span className="text-gold-grad">Tap your vibe.</span>
            </h2>
          </div>

          <div>
            <p className="text-xs font-mono-tech uppercase tracking-wider text-[#8fa89b] mb-2.5">
              1. Pick your primary goal
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {GOALS.map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGoal(g.id)}
                  className={`p-3 rounded-2xl text-left border transition cursor-pointer ${
                    goal === g.id
                      ? 'bg-[#e4c15a]/20 border-[#e4c15a] text-white shadow-lg shadow-[#e4c15a]/10'
                      : 'bg-white/5 border-white/10 text-[#a6b7ae] hover:bg-white/10'
                  }`}
                >
                  <div className="text-lg mb-1">{g.emoji}</div>
                  <div className="text-xs sm:text-sm font-bold leading-snug">{g.label}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-mono-tech uppercase tracking-wider text-[#8fa89b] mb-2.5">
              2. What matters most to you?
            </p>
            <div className="flex flex-wrap gap-2.5">
              {PRIORITIES.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPriority(p.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border inline-flex items-center gap-1.5 transition cursor-pointer ${
                    priority === p.id
                      ? 'bg-[#e83e8c]/25 border-[#e83e8c] text-white'
                      : 'bg-white/5 border-white/10 text-[#a6b7ae] hover:bg-white/10'
                  }`}
                >
                  {priority === p.id && <Check className="w-3.5 h-3.5 text-[#ff8ac0]" />}
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Recommendation Result */}
        <div className="lg:col-span-5 bg-[#08100d]/90 border border-[#e4c15a]/30 rounded-2xl p-6 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
                Recommended Match
              </span>
              <span className="text-[11px] font-mono-tech text-[#e4c15a]">{rec.offer}</span>
            </div>
            <h3 className="text-xl font-extrabold text-white leading-snug">{rec.title}</h3>
            <p className="text-sm text-[#a6b7ae] mt-2">{rec.note}</p>
            <div className="mt-4 pt-3 border-t border-white/10 text-xs text-[#8fa89b]">
              Led by <span className="text-white font-semibold">{rec.doctor}</span> •{' '}
              {PRIORITIES.find((p) => p.id === priority)?.label}
            </div>
          </div>

          <button
            onClick={() => onBookService(rec.serviceName)}
            className="cta-shimmer w-full rounded-xl py-3.5 px-5 flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            Book This Plan Now <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
