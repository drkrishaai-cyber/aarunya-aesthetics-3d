import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MoveHorizontal, Sparkles, X } from 'lucide-react';
import { CLINIC_PHOTOS } from '../data/clinicData';

const CATEGORIES = ['All', 'Reception', 'Dental Suite', 'Skin & Laser', 'Cabin & Care', 'Exterior', 'Offers'];

function getSignedOffset(index, current, count) {
  let diff = index - current;
  if (count > 3) {
    const half = count / 2;
    while (diff > half) diff -= count;
    while (diff < -half) diff += count;
  }
  return diff;
}

export default function Clinic3DStage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  const filteredPhotos =
    activeCategory === 'All'
      ? CLINIC_PHOTOS
      : CLINIC_PHOTOS.filter((p) => p.category === activeCategory);

  const count = filteredPhotos.length || 1;
  const safeIndex = ((activeIndex % count) + count) % count;
  const activePhoto = filteredPhotos[safeIndex] || CLINIC_PHOTOS[0];

  const stageRef = useRef(null);
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartIndexRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const velocityRef = useRef(0);
  const movedRef = useRef(0);
  const rafRef = useRef(0);

  // Sync target when activeIndex changes from buttons/thumbnails/categories
  useEffect(() => {
    if (isDraggingRef.current) return;
    if (count > 3) {
      // Choose shortest circular path from current continuous position
      const curr = currentRef.current;
      let delta = safeIndex - (((curr % count) + count) % count);
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
      targetRef.current = curr + delta;
    } else {
      targetRef.current = safeIndex;
    }
  }, [safeIndex, count]);

  // Reset cleanly on category change
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setActiveIndex(0);
    targetRef.current = 0;
    currentRef.current = 0;
    setVirtualIndex(0);
  };

  // Continuous 60fps spring animation loop
  useEffect(() => {
    let running = true;
    const tick = () => {
      if (!running) return;
      const curr = currentRef.current;
      const targ = targetRef.current;
      const next = curr + (targ - curr) * (isDraggingRef.current ? 0.45 : 0.14);

      if (Math.abs(next - curr) > 0.0005 || isDraggingRef.current) {
        currentRef.current = next;
        setVirtualIndex(next);
      } else if (curr !== targ) {
        currentRef.current = targ;
        setVirtualIndex(targ);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const stepPhoto = useCallback(
    (dir) => {
      setHasInteracted(true);
      setActiveIndex((prev) => {
        const next = prev + dir;
        if (count <= 3) {
          return Math.max(0, Math.min(count - 1, (prev + dir + count) % count));
        }
        return ((next % count) + count) % count;
      });
    },
    [count]
  );

  // Pointer & touch swipe handlers
  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartIndexRef.current = currentRef.current;
    lastXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    velocityRef.current = 0;
    movedRef.current = 0;
    setHasInteracted(true);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    movedRef.current = Math.max(movedRef.current, Math.abs(dx));

    const stageWidth = stageRef.current?.clientWidth || 360;
    const pixelsPerCard = Math.max(115, Math.min(240, stageWidth * 0.42));
    let nextTarget = dragStartIndexRef.current - dx / pixelsPerCard;

    if (count <= 3) {
      nextTarget = Math.max(-0.35, Math.min(count - 0.65, nextTarget));
    }

    targetRef.current = nextTarget;

    const now = performance.now();
    const dt = Math.max(8, now - lastTimeRef.current);
    velocityRef.current = (e.clientX - lastXRef.current) / dt; // px/ms
    lastXRef.current = e.clientX;
    lastTimeRef.current = now;
  };

  const finishDrag = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    // Flick inertia projection
    const flickCards = Math.max(-1.6, Math.min(1.6, velocityRef.current * 0.9));
    let snapped = Math.round(targetRef.current - flickCards);

    if (count <= 3) {
      snapped = Math.max(0, Math.min(count - 1, snapped));
      targetRef.current = snapped;
      setActiveIndex(snapped);
    } else {
      targetRef.current = snapped;
      const wrapped = ((snapped % count) + count) % count;
      setActiveIndex(wrapped);
    }
  };

  const handleCardClick = (idx, photo) => {
    // Ignore accidental click right after dragging
    if (movedRef.current > 10) return;
    setHasInteracted(true);
    if (idx === safeIndex) {
      setLightboxPhoto(photo);
    } else {
      setActiveIndex(idx);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') stepPhoto(-1);
    if (e.key === 'ArrowRight') stepPhoto(1);
  };

  return (
    <section id="clinic-3d-tour" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono-tech uppercase tracking-widest bg-[#e4c15a]/15 text-[#f8e7a8] border border-[#e4c15a]/30 mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Interactive 3D Space • Real Google Clinic Photos
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Step Inside <span className="text-gold-grad">Aarunya</span> in 3D
          </h2>
          <p className="text-[#a6b7ae] mt-2 max-w-2xl text-sm sm:text-base">
            Flick or drag across the 3D gallery cards—tap any side room to bring it forward, or tap the center room to zoom in.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#e4c15a] text-[#070c0a] shadow-lg shadow-[#e4c15a]/25'
                  : 'bg-white/5 text-[#a6b7ae] hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Interactive Spatial CoverFlow Deck */}
      <div
        className="glass-gold rounded-2xl sm:rounded-3xl overflow-hidden relative focus:outline-none"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label="3D Clinic Photo Carousel"
      >
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onPointerLeave={finishDrag}
          style={{ perspective: '1200px', touchAction: 'pan-y' }}
          className="relative w-full h-[280px] sm:h-[380px] md:h-[420px] flex items-center justify-center overflow-hidden select-none cursor-grab active:cursor-grabbing bg-[radial-gradient(circle_at_50%_45%,rgba(228,193,90,0.14),rgba(7,12,10,0.92)_72%)]"
        >
          {/* Ambient Floor Glow */}
          <div className="pointer-events-none absolute bottom-5 w-3/4 h-12 rounded-full bg-[#e4c15a]/15 blur-2xl" />

          {/* 3D Cards Stage */}
          <div
            className="relative w-full h-full flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {filteredPhotos.map((photo, idx) => {
              const normVirtual =
                count > 3 ? ((virtualIndex % count) + count) % count : virtualIndex;
              const diff = getSignedOffset(idx, normVirtual, count);
              const absDiff = Math.abs(diff);

              if (absDiff > 3.2) return null;

              const isCenter = idx === safeIndex && absDiff < 0.35;
              const translateX = diff * 64; // % of card width
              const translateZ = -absDiff * 135; // px depth
              const rotateY = Math.max(-44, Math.min(44, -diff * 25));
              const scale = Math.max(0.68, 1 - absDiff * 0.14);
              const opacity = Math.max(0, 1 - absDiff * 0.27);
              const zIndex = Math.round(100 - absDiff * 15);

              return (
                <div
                  key={photo.id}
                  onClick={() => handleCardClick(idx, photo)}
                  style={{
                    transform: `translate3d(${translateX}%, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                    transformStyle: 'preserve-3d',
                  }}
                  className={`absolute w-[68%] sm:w-[48%] md:w-[40%] lg:w-[35%] max-w-[430px] aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer shadow-2xl border-2 transition-[border-color,box-shadow] duration-200 ${
                    isCenter
                      ? 'border-[#e4c15a] shadow-[0_24px_60px_rgba(0,0,0,0.75),0_0_32px_rgba(228,193,90,0.22)]'
                      : 'border-white/20 shadow-[0_18px_40px_rgba(0,0,0,0.65)]'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    draggable={false}
                    className="w-full h-full object-cover pointer-events-none"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 transition-opacity ${
                      isCenter ? 'opacity-100' : 'opacity-65'
                    }`}
                  />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="text-[10px] sm:text-xs font-bold text-white truncate drop-shadow">
                      {photo.title}
                    </span>
                    {isCenter && (
                      <span className="shrink-0 text-[10px] font-mono-tech px-2 py-0.5 rounded-full bg-[#e4c15a] text-[#070c0a] font-bold">
                        Tap to Zoom
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Swipe Hint Pill */}
          {!hasInteracted && (
            <div className="pointer-events-none absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-mono-tech text-[#f8e7a8] animate-pulse z-20">
              <MoveHorizontal className="w-3.5 h-3.5" /> Swipe or Drag 3D
            </div>
          )}

          {/* Zoom Room Button */}
          <div className="absolute top-3.5 right-3.5 z-20">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setLightboxPhoto(activePhoto);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 hover:bg-[#e4c15a] hover:text-[#070c0a] text-xs font-semibold text-[#f8e7a8] border border-[#e4c15a]/35 backdrop-blur-md transition cursor-pointer"
            >
              <Expand className="w-3.5 h-3.5" /> Zoom Room
            </button>
          </div>

          {/* Floating Stage Arrows for Quick Tap on Mobile & Desktop */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              stepPhoto(-1);
            }}
            aria-label="Previous clinic photo"
            className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-2.5 rounded-full bg-black/60 hover:bg-[#e4c15a] hover:text-[#070c0a] text-white border border-white/20 backdrop-blur-md transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              stepPhoto(1);
            }}
            aria-label="Next clinic photo"
            className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-2.5 rounded-full bg-black/60 hover:bg-[#e4c15a] hover:text-[#070c0a] text-white border border-white/20 backdrop-blur-md transition cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Active Room Caption + Counter */}
        <div className="border-t border-white/10 bg-[#080f0c]/95 px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] font-mono-tech uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#e83e8c]/20 text-[#ff8ac0] border border-[#e83e8c]/35">
                {activePhoto.category}
              </span>
              <span className="text-xs text-[#8fa89b] font-mono-tech">
                {safeIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-bold text-white mt-1">{activePhoto.title}</h3>
            <p className="text-xs sm:text-sm text-[#a6b7ae]">{activePhoto.caption}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => stepPhoto(-1)}
              aria-label="Previous clinic photo"
              className="p-2.5 rounded-full bg-white/5 hover:bg-[#e4c15a] hover:text-[#070c0a] border border-white/15 transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => stepPhoto(1)}
              aria-label="Next clinic photo"
              className="p-2.5 rounded-full bg-white/5 hover:bg-[#e4c15a] hover:text-[#070c0a] border border-white/15 transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="px-4 sm:px-5 pb-4 pt-2 flex gap-2.5 overflow-x-auto bg-[#080f0c]/95">
          {filteredPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              onClick={() => {
                setHasInteracted(true);
                setActiveIndex(idx);
              }}
              className={`relative shrink-0 w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden border-2 transition cursor-pointer ${
                idx === safeIndex
                  ? 'border-[#e4c15a] scale-105 shadow-md shadow-[#e4c15a]/30'
                  : 'border-white/10 opacity-60 hover:opacity-100'
              }`}
            >
              <img src={photo.src} alt={photo.title} className="w-full h-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full glass-gold rounded-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 hover:bg-[#e4c15a] hover:text-black text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.title}
              className="w-full max-h-[72dvh] object-contain bg-black"
            />
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#09110e]">
              <div>
                <h4 className="text-lg font-bold text-[#f8e7a8]">{lightboxPhoto.title}</h4>
                <p className="text-sm text-[#a6b7ae]">{lightboxPhoto.caption}</p>
              </div>
              <span className="text-xs font-mono-tech text-[#8fa89b] shrink-0">Source: Google Business Profile</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
