import React, { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import HeroShowcase from './components/HeroShowcase';
import Clinic3DStage from './components/Clinic3DStage';
import GlowQuiz from './components/GlowQuiz';
import BookingModal from './components/BookingModal';
import TiltCard from './components/TiltCard';
import {
  CLINIC_HIGHLIGHTS,
  CLINIC_INFO,
  DOCTORS,
  REVIEW_TOPICS,
  REVIEWS,
  TREATMENTS,
  imgUrl,
} from './data/clinicData';

const MARQUEE_ITEMS = [
  '4.9★ GOOGLE RATED (32 REVIEWS)',
  'PAINLESS ROOT CANAL',
  'HYDRAFACIAL & GLASS SKIN',
  'TEETH WHITENING DROP ₹3,000',
  'FULL BODY LASER',
  'HAIR PRP RESTORATION',
  'PRACTICING SINCE 2010',
  'KANDIVALI WEST, MUMBAI',
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dental');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openBooking = (serviceName = '') => {
    setSelectedService(serviceName);
    setBookingOpen(true);
  };

  const currentTreatment = TREATMENTS[activeTab];

  return (
    <div className="min-h-screen text-[#f5f7f5] relative selection:bg-[#e4c15a] selection:text-[#070c0a]">
      {/* Top Single Clean Sticky Navbar (Fixes duplicate nav bug from old site) */}
      <header className="sticky top-0 z-40 px-3 sm:px-6 pt-2.5 sm:pt-3">
        <nav className="max-w-7xl mx-auto glass-panel rounded-2xl px-3.5 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
          <a href="#top" className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <img
              src={imgUrl('logo.png')}
              alt="Aarunya Aesthetics Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 object-contain rounded-xl bg-black/40 p-1 border border-[#e4c15a]/30 shrink-0"
            />
            <div className="min-w-0">
              <div className="font-display font-extrabold text-sm sm:text-lg leading-none text-gold-grad truncate">
                Aarunya Aesthetics
              </div>
              <div className="text-[9px] sm:text-[10px] font-mono-tech uppercase tracking-widest text-[#8fa89b] mt-1 truncate">
                Dental • Skin • Hair • Laser
              </div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#c5d4cc]">
            <a href="#clinic-3d-tour" className="hover:text-[#f8e7a8] transition">
              3D Clinic Tour
            </a>
            <a href="#glow-menu" className="hover:text-[#f8e7a8] transition">
              Glow Menu
            </a>
            <a href="#doctors" className="hover:text-[#f8e7a8] transition">
              Doctors
            </a>
            <a href="#reviews" className="hover:text-[#f8e7a8] transition">
              4.9★ Reviews
            </a>
            <a href="#visit" className="hover:text-[#f8e7a8] transition">
              Kandivali West
            </a>
          </div>

          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={`https://wa.me/${CLINIC_INFO.phonePrimaryRaw}?text=${encodeURIComponent(
                'Hi Aarunya Aesthetics! I found you online and want to book a consultation.'
              )}`}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 hover:bg-emerald-500/25 transition inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
            </a>
            <button
              onClick={() => openBooking()}
              className="cta-shimmer px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" /> Book Slot
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {mobileMenuOpen && (
          <div className="lg:hidden max-w-7xl mx-auto mt-2 glass-gold rounded-2xl p-4 flex flex-col gap-3 text-sm font-semibold">
            <a href="#clinic-3d-tour" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#f8e7a8]">
              3D Clinic Tour
            </a>
            <a href="#glow-menu" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#f8e7a8]">
              Glow Menu &amp; Offers
            </a>
            <a href="#doctors" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#f8e7a8]">
              Meet the Doctors
            </a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#f8e7a8]">
              4.9★ Google Reviews
            </a>
            <a href="#visit" onClick={() => setMobileMenuOpen(false)} className="py-1.5 hover:text-[#f8e7a8]">
              Visit Kandivali West
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openBooking();
              }}
              className="cta-shimmer py-3 rounded-xl text-center font-extrabold cursor-pointer"
            >
              Book Instant Appointment
            </button>
          </div>
        )}
      </header>

      {/* HERO SECTION WITH MEANINGFUL INTERACTIVE CLINIC SHOWCASE */}
      <section id="top" className="relative overflow-hidden bg-grid-pattern pt-5 pb-12 sm:pt-9 sm:pb-16 lg:pt-12 lg:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Copy & High-Intent CTAs */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 relative z-10 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="#reviews"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#e4c15a]/15 border border-[#e4c15a]/35 text-[11px] sm:text-xs font-bold text-[#f8e7a8]"
              >
                <Star className="w-3.5 h-3.5 fill-[#e4c15a] text-[#e4c15a] shrink-0" />
                <span>{CLINIC_INFO.rating} ★ ({CLINIC_INFO.reviewCount} Google Reviews)</span>
              </a>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] sm:text-xs font-mono-tech text-[#a6b7ae]">
                <MapPin className="w-3.5 h-3.5 text-[#e83e8c] shrink-0" /> Kandivali West • Since 2010
              </span>
            </div>

            <h1 className="font-display text-[clamp(2.1rem,6.5vw,4rem)] font-extrabold leading-[1.03] tracking-tight">
              SMILE. SHINE.{' '}
              <span className="text-glow-grad block sm:inline">GLOW.</span>
              <span className="block text-[clamp(1.2rem,3vw,2.1rem)] font-bold text-[#c6d6ce] mt-2.5 sm:mt-3 font-sans tracking-normal">
                Painless Dental + Aesthetic Glow Studio
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#a6b7ae] max-w-xl leading-relaxed">
              Where clinical precision meets boutique calm. Experience single-visit painless root canals,
              LED teeth whitening, HydraFacials, full-body laser &amp; hair PRP under one roof—led by{' '}
              <span className="text-white font-semibold">Dr. Rushikesh &amp; Dr. Rashmika Pundekar</span>.
            </p>

            {/* Primary High-CTA Stack */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                onClick={() => openBooking()}
                className="cta-shimmer px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl text-sm sm:text-base inline-flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
              >
                Book Instant Slot <ArrowUpRight className="w-5 h-5" />
              </button>
              <a
                href={`https://wa.me/${CLINIC_INFO.phonePrimaryRaw}?text=${encodeURIComponent(
                  'Hi Aarunya Aesthetics! I want to claim/book my consultation in Kandivali West.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 sm:py-4 rounded-2xl text-sm sm:text-base font-bold bg-[#14261f] hover:bg-[#1b3329] text-white border border-emerald-400/35 inline-flex items-center justify-center gap-2 transition min-h-[48px]"
              >
                <MessageCircle className="w-5 h-5 text-emerald-400" /> WhatsApp Express
              </a>
            </div>

            {/* Inaugural Offer Highlight Pill */}
            <button
              onClick={() => openBooking('LED Teeth Whitening (₹3,000 Offer)')}
              className="w-full sm:w-auto text-left glass-panel hover:border-[#e83e8c]/50 rounded-2xl p-3 sm:p-3.5 sm:pr-5 flex items-center gap-3 sm:gap-3.5 transition group cursor-pointer"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#e83e8c] to-[#e4c15a] flex items-center justify-center text-[#070c0a] font-extrabold shrink-0">
                ⚡
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[10px] sm:text-xs font-mono-tech uppercase tracking-wider text-[#ff8ac0]">
                  Limited Clinic Drop • Teeth Whitening
                </div>
                <div className="text-xs sm:text-sm font-bold text-white flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span>In-Clinic LED Whitening at ₹3,000/-</span>
                  <span className="line-through text-xs text-[#8fa89b]">₹5,000</span>
                  <ArrowUpRight className="w-4 h-4 text-[#e4c15a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition shrink-0" />
                </div>
              </div>
            </button>
          </div>

          {/* Right Meaningful Interactive Clinic Showcase */}
          <div className="lg:col-span-6 relative min-w-0">
            <HeroShowcase onBookService={(svc) => openBooking(svc)} />
          </div>
        </div>
      </section>

      {/* KINETIC MARQUEE */}
      <div className="border-y border-white/10 bg-[#0d1914] py-3.5 overflow-hidden">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="mx-6 text-xs sm:text-sm font-mono-tech font-bold tracking-widest text-[#e4c15a] flex items-center gap-4"
            >
              <span>{item}</span>
              <span className="text-[#e83e8c]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3D INTERACTIVE GOOGLE CLINIC TOUR */}
      <Clinic3DStage />

      {/* 15-SECOND INTERACTIVE GLOW QUIZ */}
      <GlowQuiz onBookService={(svc) => openBooking(svc)} />

      {/* INTERACTIVE GLOW MENU (TREATMENTS WITH 3D TILT CARDS) */}
      <section id="glow-menu" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest text-[#e4c15a]">
              <Award className="w-4 h-4" /> Complete Self-Care Under One Roof
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2">
              The <span className="text-glow-grad">Glow &amp; Smile</span> Menu
            </h2>
            <p className="text-[#a6b7ae] mt-2 max-w-2xl text-sm sm:text-base">
              “{CLINIC_INFO.philosophy}” — Pick any category below and lock your slot in two taps.
            </p>
          </div>

          {/* Interactive Tab Switcher */}
          <div className="flex flex-wrap gap-2 bg-[#0d1814] p-1.5 rounded-2xl border border-white/10">
            {Object.entries(TREATMENTS).map(([key, val]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  activeTab === key
                    ? 'bg-[#e4c15a] text-[#070c0a] shadow-lg'
                    : 'text-[#a6b7ae] hover:text-white'
                }`}
              >
                {val.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {currentTreatment.items.map((item) => (
            <TiltCard
              key={item.name}
              className={`rounded-3xl p-6 flex flex-col justify-between gap-5 ${
                item.highlight ? 'glass-gold' : 'glass-panel'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-[11px] font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                      item.highlight
                        ? 'bg-[#e83e8c]/20 text-[#ff8ac0] border-[#e83e8c]/40'
                        : 'bg-white/5 text-[#e4c15a] border-white/15'
                    }`}
                  >
                    {item.tag}
                  </span>
                  <span className="text-xs font-mono-tech text-[#8fa89b] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {item.duration}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-white">{item.name}</h3>
                <p className="text-sm text-[#a6b7ae] mt-2 leading-relaxed">{item.desc}</p>
              </div>

              <button
                onClick={() => openBooking(item.name)}
                className="w-full py-3 px-4 rounded-xl bg-white/8 hover:bg-[#e4c15a] hover:text-[#070c0a] text-sm font-bold text-white border border-white/10 transition flex items-center justify-between cursor-pointer"
              >
                <span>Book {item.name.split(' ')[0]} Slot</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* MEET THE DOCTORS */}
      <section id="doctors" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono-tech uppercase tracking-widest text-[#e4c15a]">
            Doctor-Led • Practicing Since 2010
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2">
            Calm Hands. <span className="text-gold-grad">Real Credentials.</span>
          </h2>
          <p className="text-[#a6b7ae] mt-3 text-sm sm:text-base">
            Patients repeatedly praise our doctors for listening patiently, explaining clear treatment plans, and making procedures pain-free.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DOCTORS.map((doc) => (
            <TiltCard key={doc.name} className="glass-gold rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
              <div className="w-36 h-44 shrink-0 rounded-2xl overflow-hidden bg-gradient-to-b from-[#1a332a] to-[#08100d] border border-[#e4c15a]/30">
                <img src={doc.image} alt={doc.name} className="w-full h-full object-cover object-top" />
              </div>
              <div className="space-y-3 text-center sm:text-left">
                <span className="inline-block text-[11px] font-mono-tech uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#e4c15a]/15 text-[#f8e7a8] border border-[#e4c15a]/30">
                  {doc.since}
                </span>
                <div>
                  <h3 className="text-2xl font-extrabold text-white">{doc.name}</h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#8fa89b] mt-0.5">{doc.credentials}</p>
                </div>
                <p className="text-sm text-[#c6d6ce] leading-relaxed">{doc.bio}</p>
                <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 pt-1">
                  {doc.specialties.map((sp) => (
                    <span key={sp} className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#a6b7ae]">
                      {sp}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* 4.9★ GOOGLE REVIEWS & SOCIAL PROOF */}
      <section id="reviews" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="glass-panel rounded-3xl p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-display text-4xl sm:text-5xl font-extrabold text-gold-grad">
                  4.9★
                </span>
                <div>
                  <div className="font-bold text-white text-lg">Google Verified Rating</div>
                  <div className="text-xs text-[#a6b7ae]">
                    31 five-star reviews out of 32 total patient reviews
                  </div>
                </div>
              </div>
            </div>

            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-2xl bg-white/8 hover:bg-white/15 border border-white/15 text-sm font-bold inline-flex items-center gap-2 self-start lg:self-auto transition"
            >
              Read All Google Reviews <ArrowUpRight className="w-4 h-4 text-[#e4c15a]" />
            </a>
          </div>

          {/* Review Topic Chips */}
          <div className="flex flex-wrap gap-2 mb-8">
            {REVIEW_TOPICS.map((topic) => (
              <span
                key={topic.label}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#13251e] border border-[#8fa89b]/25 text-[#d7e5dd]"
              >
                {topic.label} <span className="text-[#e4c15a] ml-1">({topic.count})</span>
              </span>
            ))}
          </div>

          {/* Real Review Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {REVIEWS.map((rev) => (
              <div key={rev.author} className="rounded-2xl bg-[#09120e] border border-white/10 p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-0.5 text-[#e4c15a]">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-[#e4c15a]" />
                      ))}
                    </div>
                    <span className="text-[11px] font-mono-tech text-[#8fa89b]">{rev.tag}</span>
                  </div>
                  <p className="text-sm text-[#d6e2dc] leading-relaxed">“{rev.quote}”</p>
                </div>
                <div className="flex items-center justify-between text-xs pt-3 border-t border-white/10">
                  <span className="font-bold text-white">{rev.author}</span>
                  <span className="text-[#8fa89b]">{rev.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISIT & LOCATION (KANDIVALI WEST ACCURATE MAP + UNIFIED CONTACTS) */}
      <section id="visit" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 glass-gold rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech uppercase tracking-widest text-[#e4c15a]">
                <MapPin className="w-3.5 h-3.5" /> Visit the Clinic
              </span>
              <h2 className="font-display text-3xl font-extrabold text-white">
                Kandivali West, <span className="text-gold-grad">Mumbai</span>
              </h2>
              <p className="text-sm text-[#c6d6ce] leading-relaxed">{CLINIC_INFO.address}</p>

              <div className="space-y-2.5 text-sm pt-2">
                <div className="flex items-center gap-2.5 text-[#d6e2dc]">
                  <Clock className="w-4 h-4 text-[#e4c15a] shrink-0" />
                  <span>
                    {CLINIC_INFO.hoursWeekday} • <span className="text-[#8fa89b]">{CLINIC_INFO.hoursSunday}</span>
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#e4c15a] shrink-0" />
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    <a href={`tel:${CLINIC_INFO.phonePrimary.replace(/\s+/g, '')}`} className="text-white font-bold hover:text-[#f8e7a8]">
                      {CLINIC_INFO.phonePrimary}
                    </a>
                    <span className="text-[#8fa89b]">/</span>
                    <a href={`tel:${CLINIC_INFO.phoneGbp.replace(/\s+/g, '')}`} className="text-[#c6d6ce] hover:text-[#f8e7a8]">
                      {CLINIC_INFO.phoneGbpDisplay}
                    </a>
                    <span className="text-[#8fa89b]">/</span>
                    <a href="tel:02231901319" className="text-[#c6d6ce] hover:text-[#f8e7a8]">
                      {CLINIC_INFO.landline}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {CLINIC_HIGHLIGHTS.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#a6b7ae]"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" /> {h}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-3 px-4 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-bold text-center inline-flex items-center justify-center gap-1.5 transition"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#e4c15a]" /> Get Directions
                </a>
                <button
                  onClick={() => openBooking()}
                  className="cta-shimmer py-3 px-4 rounded-xl text-xs font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" /> Book Appointment
                </button>
              </div>
              <p className="text-[11px] text-[#8fa89b]">
                Sister Clinic: <span className="text-[#c6d6ce]">{CLINIC_INFO.sisterBranch.name}</span> — Kurar Village, Malad East
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 glass-panel rounded-3xl overflow-hidden min-h-[280px] sm:min-h-[360px] relative">
            <iframe
              title="Aarunya Aesthetics Kandivali West Location"
              src="https://maps.google.com/maps?q=19.202258,72.8419194&z=16&output=embed"
              className="w-full h-full min-h-[280px] sm:min-h-[360px] border-0 grayscale-[20%] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-xs text-[#8fa89b] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#e4c15a]" />
          <span>
            © {new Date().getFullYear()} {CLINIC_INFO.name} ({CLINIC_INFO.marathiName}) • Kandivali West, Mumbai
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white transition">
            {CLINIC_INFO.email}
          </a>
          <a href={CLINIC_INFO.shareGoogleUrl} target="_blank" rel="noreferrer" className="hover:text-[#f8e7a8] transition">
            Google Profile
          </a>
          <a href={CLINIC_INFO.bookingWidgetUrl} target="_blank" rel="noreferrer" className="hover:text-[#f8e7a8] transition">
            MyDigitalClinic Portal
          </a>
        </div>
      </footer>

      {/* NON-OVERLAPPING FLOATING BOTTOM GLASS CTA DOCK */}
      <div className="fixed bottom-[max(0.85rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-xl">
        <div className="glass-gold rounded-2xl px-2.5 sm:px-3 py-2 sm:py-2.5 flex items-center justify-between gap-1.5 sm:gap-2 shadow-2xl">
          <button
            onClick={() => openBooking()}
            className="cta-shimmer flex-1 py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer min-h-[42px] whitespace-nowrap"
          >
            <Calendar className="w-4 h-4 shrink-0" /> Book Slot
          </button>
          <a
            href={`https://wa.me/${CLINIC_INFO.phonePrimaryRaw}?text=${encodeURIComponent(
              'Hi Aarunya Aesthetics! I want to book a consultation.'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="flex-1 py-2.5 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-bold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 inline-flex items-center justify-center gap-1.5 transition min-h-[42px] whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" /> WhatsApp
          </a>
          <a
            href={`tel:${CLINIC_INFO.phonePrimary.replace(/\s+/g, '')}`}
            className="py-2.5 px-3 sm:px-3.5 rounded-xl text-xs sm:text-sm font-bold bg-white/8 hover:bg-white/15 text-white border border-white/15 inline-flex items-center justify-center gap-1.5 transition min-h-[42px]"
            aria-label="Call Aarunya Aesthetics"
          >
            <Phone className="w-4 h-4 text-[#e4c15a]" />
            <span className="hidden sm:inline">Call</span>
          </a>
          <a
            href={CLINIC_INFO.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="py-2.5 px-3 sm:px-3.5 rounded-xl text-xs sm:text-sm font-bold bg-white/8 hover:bg-white/15 text-white border border-white/15 inline-flex items-center justify-center gap-1.5 transition min-h-[42px]"
            aria-label="Open Google Maps Directions"
          >
            <MapPin className="w-4 h-4 text-[#e83e8c]" />
            <span className="hidden sm:inline">Map</span>
          </a>
        </div>
      </div>

      {/* BOOKING MODAL */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        preselectedService={selectedService}
      />
    </div>
  );
}
