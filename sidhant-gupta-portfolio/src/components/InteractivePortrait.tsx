import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
}

export const InteractivePortrait: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const animRef = useRef<number>(0);

  const [isHovered, setIsHovered] = useState(false);
  const [isColorRevealed, setIsColorRevealed] = useState(false);
  const [isAnimatingParticles, setIsAnimatingParticles] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [ripple, setRipple] = useState<{ x: number; y: number; key: number } | null>(null);

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 9;
    const rx = -((y - rect.height / 2) / (rect.height / 2)) * 9;
    setTilt({
      rx,
      ry,
      gx: (x / rect.width) * 100,
      gy: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const triggerParticleReconstruction = (clickX: number, clickY: number) => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!container || !canvas || !img) return;

    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;

    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsColorRevealed((prev) => !prev);
      return;
    }

    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Sample image pixels at a crisp grid step so performance stays 60fps
    const offscreen = document.createElement('canvas');
    offscreen.width = width;
    offscreen.height = height;
    const offCtx = offscreen.getContext('2d');
    if (!offCtx) return;

    // Object-cover draw math matching CSS object-cover object-top
    const imgRatio = img.naturalWidth / Math.max(img.naturalHeight, 1);
    const boxRatio = width / height;
    let drawW = width;
    let drawH = height;
    let offsetX = 0;
    let offsetY = 0;
    if (imgRatio > boxRatio) {
      drawW = height * imgRatio;
      offsetX = (width - drawW) / 2;
    } else {
      drawH = width / imgRatio;
      offsetY = 0; // top aligned to keep face framed
    }
    offCtx.drawImage(img, offsetX, offsetY, drawW, drawH);

    let pixelData: Uint8ClampedArray;
    try {
      pixelData = offCtx.getImageData(0, 0, width, height).data;
    } catch {
      setIsColorRevealed(true);
      return;
    }

    const step = width < 320 ? 7 : 8;
    const particles: Particle[] = [];

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const idx = (y * width + x) * 4;
        const a = pixelData[idx + 3];
        if (a < 20) continue;
        const r = pixelData[idx];
        const g = pixelData[idx + 1];
        const b = pixelData[idx + 2];

        const dx = x - clickX;
        const dy = y - clickY;
        const dist = Math.max(Math.hypot(dx, dy), 1);
        const angle = Math.atan2(dy, dx);
        const burst = Math.max(4, 24 - dist * 0.045);

        particles.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: Math.cos(angle) * burst + (Math.random() - 0.5) * 4,
          vy: Math.sin(angle) * burst + (Math.random() - 0.5) * 4,
          color: `rgb(${r},${g},${b})`,
          size: step * 0.68,
        });
      }
    }

    if (animRef.current) cancelAnimationFrame(animRef.current);
    setIsAnimatingParticles(true);
    setIsColorRevealed(true);

    const startTime = performance.now();
    const duration = 1250; // ms

    const renderFrame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      ctx.clearRect(0, 0, width, height);

      // Phase 1 (0..0.38): Burst outward; Phase 2 (0.38..1): Reconstruct cleanly
      const pullStrength = progress < 0.35 ? 0.015 : 0.14 + progress * 0.12;
      const damping = progress < 0.35 ? 0.92 : 0.8;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.vx = p.vx * damping + (p.originX - p.x) * pullStrength;
        p.vy = p.vy * damping + (p.originY - p.y) * pullStrength;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      if (progress < 1) {
        animRef.current = requestAnimationFrame(renderFrame);
      } else {
        ctx.clearRect(0, 0, width, height);
        setIsAnimatingParticles(false);
      }
    };

    animRef.current = requestAnimationFrame(renderFrame);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    soundEngine.playTransition(440);
    const rect = containerRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    setRipple({ x: clickX, y: clickY, key: Date.now() });
    triggerParticleReconstruction(clickX, clickY);
  };

  const showFullColor = isHovered || isColorRevealed;

  return (
    <div className="relative flex flex-col items-center">
      {/* Subtle 3D floating aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[2rem] opacity-70 blur-3xl transition-all duration-700"
        style={{
          background: showFullColor
            ? 'radial-gradient(circle at 50% 45%, rgba(121, 82, 160, 0.38), rgba(192, 192, 192, 0.14) 55%, transparent 75%)'
            : 'radial-gradient(circle at 50% 45%, rgba(192, 192, 192, 0.14), rgba(121, 82, 160, 0.14) 55%, transparent 75%)',
        }}
      />

      {/* Interactive 3D Portrait Container */}
      <div
        ref={containerRef}
        role="button"
        tabIndex={0}
        aria-label="Interactive portrait of Sidhant Gupta. Hover for color and 3D depth, click or tap to trigger particle reconstruction."
        data-cursor="portrait"
        data-cursor-label="TRANSFORM"
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (containerRef.current) {
              triggerParticleReconstruction(
                containerRef.current.clientWidth / 2,
                containerRef.current.clientHeight / 2
              );
            }
          }
        }}
        style={{
          transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: isHovered ? 'transform 120ms ease-out' : 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="group relative aspect-[3/4] w-72 sm:w-80 md:w-[360px] cursor-pointer overflow-hidden rounded-[2rem] border border-[#C0C0C0]/20 bg-[#111111] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.95)] outline-none focus-visible:ring-2 focus-visible:ring-[#7952A0]"
      >
        {/* Actual Owner Photograph */}
        <img
          ref={imgRef}
          src="/images/profile.jpg"
          alt="Sidhant Gupta — AI/ML Engineer and Creative Artist"
          className={`h-full w-full object-cover object-top transition-all duration-700 ease-out ${
            showFullColor ? 'grayscale-0 contrast-105 brightness-100 scale-[1.02]' : 'grayscale contrast-110 brightness-90 scale-100'
          } ${isAnimatingParticles ? 'opacity-25' : 'opacity-100'}`}
        />

        {/* Particle Reconstruction Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-300 ${
            isAnimatingParticles ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Dynamic Purple & Silver Cursor Spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: isHovered ? 0.9 : 0.25,
            background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(121, 82, 160, 0.28), rgba(192, 192, 192, 0.1) 45%, transparent 75%)`,
          }}
        />

        {/* Dark Luxury Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/30 opacity-85"
        />

        {/* Click Circular Ripple */}
        <AnimatePresence>
          {ripple && (
            <motion.span
              key={ripple.key}
              initial={{ scale: 0, opacity: 0.75 }}
              animate={{ scale: 4.5, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
              style={{
                left: ripple.x,
                top: ripple.y,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none absolute h-24 w-24 rounded-full border border-[#9B72C7] bg-[#7952A0]/25"
            />
          )}
        </AnimatePresence>

        {/* Bottom Glass Caption / Signature Reveal */}
        <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-[#080808]/75 px-4 py-3 backdrop-blur-md">
          <AnimatePresence mode="wait">
            {isColorRevealed ? (
              <motion.div
                key="quote"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="flex items-start gap-2.5"
              >
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#9B72C7]" />
                <p className="font-serif italic text-xs sm:text-sm leading-relaxed text-[#F5F5F5]">
                  &ldquo;More than just code. A mind full of creativity.&rdquo;
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#C0C0C0]"
              >
                <span>Hover to Illuminate</span>
                <span className="text-[#9B72C7]">Click / Tap</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
