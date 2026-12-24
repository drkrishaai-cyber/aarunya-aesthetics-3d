import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const VIBE_PALETTES = {
  gold: {
    primary: 0xe4c15a,
    secondary: 0x8fa89b,
    accent: 0xfff0b8,
    rim: 0xe83e8c,
  },
  rose: {
    primary: 0xe83e8c,
    secondary: 0xf8b4d9,
    accent: 0xe4c15a,
    rim: 0x8b5cf6,
  },
  sage: {
    primary: 0x6ee7b7,
    secondary: 0x8fa89b,
    accent: 0xe4c15a,
    rim: 0x38bdf8,
  },
};

export default function HeroCanvas3D({ vibe = 'gold', onInteract }) {
  const containerRef = useRef(null);
  const vibeRef = useRef(vibe);
  vibeRef.current = vibe;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 540;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 6.4);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0xffe7a3, 4.5, 25);
    keyLight.position.set(3.5, 3.2, 4.2);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xe83e8c, 3.8, 22);
    rimLight.position.set(-4, -2.5, 3.2);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x8fa89b, 1.5);
    fillLight.position.set(0, 4, -3);
    scene.add(fillLight);

    // Master sculptural group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // Inner glowing crystal core
    const coreGeo = new THREE.IcosahedronGeometry(0.92, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xe4c15a,
      emissive: 0x5c430d,
      emissiveIntensity: 0.6,
      metalness: 0.92,
      roughness: 0.16,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // Sculptural torus-knot outer enamel/glass ribbon
    const knotGeo = new THREE.TorusKnotGeometry(1.38, 0.24, 160, 28, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: 0x201505,
      metalness: 0.15,
      roughness: 0.08,
      transmission: 0.68,
      thickness: 0.9,
      ior: 1.48,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      transparent: true,
      opacity: 0.92,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    sculpture.add(knotMesh);

    // Wireframe gold crown halo around the knot
    const wireGeo = new THREE.IcosahedronGeometry(2.05, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xe4c15a,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    sculpture.add(wireMesh);

    // 3 Orbital sleek rings
    const rings = [];
    const ringConfigs = [
      { radius: 2.35, tube: 0.022, rx: Math.PI / 3, ry: 0.4 },
      { radius: 2.65, tube: 0.016, rx: -Math.PI / 4, ry: -0.6 },
      { radius: 1.85, tube: 0.018, rx: Math.PI / 2.2, ry: 0.9 },
    ];
    ringConfigs.forEach((cfg, idx) => {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 120);
      const rMat = new THREE.MeshStandardMaterial({
        color: idx === 1 ? 0xe83e8c : 0xe4c15a,
        emissive: idx === 1 ? 0x611337 : 0x45350c,
        metalness: 0.88,
        roughness: 0.2,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.set(cfg.rx, cfg.ry, 0);
      sculpture.add(ring);
      rings.push(ring);
    });

    // Orbiting glass & pearl droplets
    const orbsGroup = new THREE.Group();
    sculpture.add(orbsGroup);
    const orbGeo = new THREE.SphereGeometry(0.11, 24, 24);
    const orbItems = [];
    for (let i = 0; i < 12; i++) {
      const isAccent = i % 3 === 0;
      const oMat = new THREE.MeshStandardMaterial({
        color: isAccent ? 0xe83e8c : 0xf8e7a8,
        emissive: isAccent ? 0x521230 : 0x3b2d0a,
        metalness: 0.7,
        roughness: 0.15,
      });
      const orb = new THREE.Mesh(orbGeo, oMat);
      const angle = (i / 12) * Math.PI * 2;
      const dist = 2.1 + (i % 3) * 0.42;
      const yOff = Math.sin(angle * 2) * 0.75;
      orb.position.set(Math.cos(angle) * dist, yOff, Math.sin(angle) * dist);
      orb.scale.setScalar(0.65 + (i % 4) * 0.25);
      orbsGroup.add(orb);
      orbItems.push({ mesh: orb, angle, dist, yOff, speed: 0.3 + (i % 3) * 0.12 });
    }

    // Floating ambient particles
    const starCount = 180;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 11;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xf8e7a8,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Interactive state
    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let userRotX = 0.15;
    let userRotY = 0;
    let pulseEnergy = 0;

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerX = nx;
      pointerY = ny;

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragVelY = dx * 0.008;
        dragVelX = dy * 0.008;
        userRotY += dragVelY;
        userRotX += dragVelX;
        prevX = e.clientX;
        prevY = e.clientY;
      }
    };

    const handlePointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      pulseEnergy = 1.0;
      if (onInteract) onInteract();
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    const targetPrimary = new THREE.Color();
    const targetRim = new THREE.Color();
    const targetAccent = new THREE.Color();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth palette transitions
      const pal = VIBE_PALETTES[vibeRef.current] || VIBE_PALETTES.gold;
      targetPrimary.setHex(pal.primary);
      targetRim.setHex(pal.rim);
      targetAccent.setHex(pal.accent);

      coreMat.color.lerp(targetPrimary, 0.05);
      wireMat.color.lerp(targetAccent, 0.05);
      keyLight.color.lerp(targetAccent, 0.05);
      rimLight.color.lerp(targetRim, 0.05);
      rings[1].material.color.lerp(targetRim, 0.05);
      rings[0].material.color.lerp(targetPrimary, 0.05);

      // Inertia & pointer parallax
      if (!isDragging) {
        dragVelX *= 0.94;
        dragVelY *= 0.94;
        userRotY += 0.0045 + dragVelY;
        userRotX += dragVelX;
      }

      pulseEnergy *= 0.93;
      const pulseScale = 1 + pulseEnergy * 0.14;
      sculpture.scale.setScalar(THREE.MathUtils.lerp(sculpture.scale.x, pulseScale, 0.15));

      sculpture.rotation.y = THREE.MathUtils.lerp(sculpture.rotation.y, userRotY + pointerX * 0.35, 0.08);
      sculpture.rotation.x = THREE.MathUtils.lerp(sculpture.rotation.x, userRotX - pointerY * 0.25, 0.08);
      sculpture.position.y = Math.sin(elapsed * 1.4) * 0.14;

      coreMesh.rotation.y = -elapsed * 0.55;
      coreMesh.rotation.x = elapsed * 0.35;
      knotMesh.rotation.z = elapsed * 0.18;
      wireMesh.rotation.y = elapsed * 0.12;

      rings[0].rotation.z = elapsed * 0.45;
      rings[1].rotation.z = -elapsed * 0.35;
      rings[2].rotation.x = Math.PI / 2.2 + Math.sin(elapsed * 0.7) * 0.2;

      orbItems.forEach((item, idx) => {
        const a = item.angle + elapsed * item.speed;
        item.mesh.position.set(
          Math.cos(a) * item.dist,
          item.yOff + Math.sin(elapsed * 1.6 + idx) * 0.18,
          Math.sin(a) * item.dist
        );
      });

      stars.rotation.y = elapsed * 0.03 + pointerX * 0.05;
      stars.rotation.x = pointerY * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onInteract]);

  return (
    <div
      ref={containerRef}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      aria-label="Interactive 3D Aarunya Aesthetics Crystal Sculpture — drag to rotate or click to pulse"
    />
  );
}
