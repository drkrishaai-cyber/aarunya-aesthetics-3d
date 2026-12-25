import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ChevronLeft, ChevronRight, Expand, Sparkles, X } from 'lucide-react';
import { CLINIC_PHOTOS } from '../data/clinicData';

const CATEGORIES = ['All', 'Reception', 'Dental Suite', 'Skin & Laser', 'Cabin & Care', 'Exterior', 'Offers'];

export default function Clinic3DStage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const filteredPhotos =
    activeCategory === 'All'
      ? CLINIC_PHOTOS
      : CLINIC_PHOTOS.filter((p) => p.category === activeCategory);

  const safeIndex = activeIndex >= filteredPhotos.length ? 0 : activeIndex;
  const activePhoto = filteredPhotos[safeIndex] || CLINIC_PHOTOS[0];

  const mountRef = useRef(null);
  const targetAngleRef = useRef(0);
  const currentAngleRef = useRef(0);
  const cardMeshesRef = useRef([]);
  const filteredRef = useRef(filteredPhotos);
  filteredRef.current = filteredPhotos;

  useEffect(() => {
    const count = filteredPhotos.length || 1;
    targetAngleRef.current = -(safeIndex / count) * Math.PI * 2;
  }, [safeIndex, filteredPhotos.length]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 900;
    const height = container.clientHeight || 430;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.25, width < 520 ? 7.4 : width < 900 ? 6.6 : 6.2);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);
    const spot = new THREE.PointLight(0xe4c15a, 2.6, 20);
    spot.position.set(0, 3.2, 5.5);
    scene.add(spot);

    const carouselGroup = new THREE.Group();
    scene.add(carouselGroup);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    const texturesCache = new Map();

    const buildCards = () => {
      while (carouselGroup.children.length > 0) {
        const child = carouselGroup.children[0];
        carouselGroup.remove(child);
      }
      cardMeshesRef.current = [];

      const list = filteredRef.current;
      const count = list.length;
      const radius = Math.max(2.9, Math.min(4.6, count * 0.42));

      list.forEach((photo, idx) => {
        const angle = (idx / count) * Math.PI * 2;
        const cardGroup = new THREE.Group();

        let tex = texturesCache.get(photo.src);
        if (!tex) {
          tex = loader.load(photo.src);
          tex.colorSpace = THREE.SRGBColorSpace;
          texturesCache.set(photo.src, tex);
        }

        const planeGeo = new THREE.PlaneGeometry(2.35, 1.68);
        const planeMat = new THREE.MeshBasicMaterial({
          map: tex,
          side: THREE.DoubleSide,
        });
        const plane = new THREE.Mesh(planeGeo, planeMat);
        plane.userData = { index: idx, photo };

        // Metallic gold backing bezel
        const frameGeo = new THREE.BoxGeometry(2.44, 1.77, 0.04);
        const frameMat = new THREE.MeshStandardMaterial({
          color: 0xd9b552,
          metalness: 0.85,
          roughness: 0.25,
        });
        const frame = new THREE.Mesh(frameGeo, frameMat);
        frame.position.z = -0.025;

        cardGroup.add(frame);
        cardGroup.add(plane);

        cardGroup.position.set(Math.sin(angle) * radius, 0, Math.cos(angle) * radius - radius * 0.55);
        cardGroup.rotation.y = angle;
        carouselGroup.add(cardGroup);
        cardMeshesRef.current.push(plane);
      });
    };

    buildCards();

    // Drag & click raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let startX = 0;
    let movedDist = 0;
    let hoverIndex = -1;

    const onPointerDown = (e) => {
      isDragging = true;
      startX = e.clientX;
      movedDist = 0;
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (isDragging) {
        const dx = e.clientX - startX;
        movedDist += Math.abs(dx);
        targetAngleRef.current += dx * 0.0075;
        startX = e.clientX;
      } else {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(cardMeshesRef.current);
        hoverIndex = hits.length > 0 ? hits[0].object.userData.index : -1;
        container.style.cursor = hoverIndex >= 0 ? 'pointer' : 'grab';
      }
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;

      if (movedDist < 8) {
        const rect = container.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(cardMeshesRef.current);
        if (hits.length > 0) {
          const hitData = hits[0].object.userData;
          if (hitData.index === safeIndex) {
            setLightboxPhoto(hitData.photo);
          } else {
            setActiveIndex(hitData.index);
          }
        }
      } else {
        // Snap nearest index after drag
        const count = filteredRef.current.length || 1;
        const step = (Math.PI * 2) / count;
        let normalized = (-targetAngleRef.current % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        const nearest = Math.round(normalized / step) % count;
        setActiveIndex(nearest);
      }
    };

    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 900;
      const h = container.clientHeight || 430;
      camera.aspect = w / h;
      camera.position.z = w < 520 ? 7.4 : w < 900 ? 6.6 : 6.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      currentAngleRef.current = THREE.MathUtils.lerp(currentAngleRef.current, targetAngleRef.current, 0.09);
      carouselGroup.rotation.y = currentAngleRef.current;

      // Subtle floating motion per card
      carouselGroup.children.forEach((grp, i) => {
        grp.position.y = Math.sin(t * 1.4 + i * 0.7) * 0.06;
        const targetScale = hoverIndex === i ? 1.06 : 1.0;
        grp.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activeCategory, safeIndex]);

  const stepPhoto = (dir) => {
    const len = filteredPhotos.length;
    setActiveIndex((prev) => (prev + dir + len) % len);
  };

  return (
    <section id="clinic-3d-tour" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono-tech uppercase tracking-widest bg-[#e4c15a]/15 text-[#f8e7a8] border border-[#e4c15a]/30 mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Interactive 3D Space • Real Google Clinic Photos
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
            Step Inside <span className="text-gold-grad">Aarunya</span> in 3D
          </h2>
          <p className="text-[#a6b7ae] mt-2 max-w-2xl text-sm sm:text-base">
            Drag to spin the 3D gallery ring or click any clinic room from our Google Business Profile to inspect it full-screen.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setActiveIndex(0);
              }}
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

      {/* 3D WebGL Carousel Container */}
      <div className="glass-gold rounded-2xl sm:rounded-3xl overflow-hidden relative">
        <div ref={mountRef} className="w-full h-[260px] sm:h-[360px] md:h-[410px] lg:h-[440px] relative select-none" />

        {/* Overlay Controls */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          <button
            onClick={() => setLightboxPhoto(activePhoto)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/80 text-xs font-semibold text-[#f8e7a8] border border-[#e4c15a]/30 backdrop-blur-md transition cursor-pointer"
          >
            <Expand className="w-3.5 h-3.5" /> Zoom Room
          </button>
        </div>

        {/* Active Room Caption + Prev/Next */}
        <div className="border-t border-white/10 bg-[#080f0c]/90 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-[11px] font-mono-tech uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#e83e8c]/20 text-[#ff8ac0] border border-[#e83e8c]/35">
                {activePhoto.category}
              </span>
              <span className="text-xs text-[#8fa89b] font-mono-tech">
                {safeIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
            <h3 className="text-lg font-bold text-white mt-1">{activePhoto.title}</h3>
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
        <div className="px-5 pb-4 pt-2 flex gap-2.5 overflow-x-auto bg-[#080f0c]/90">
          {filteredPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              onClick={() => setActiveIndex(idx)}
              className={`relative shrink-0 w-20 h-14 rounded-xl overflow-hidden border-2 transition cursor-pointer ${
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
