import React, { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'pointer' | 'project' | 'portrait' | 'magnetic';

export const MagneticCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [label, setLabel] = useState<string>('');
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || isReduced) {
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let glowX = mouseX;
    let glowY = mouseY;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorEl) {
        const nextVar = (cursorEl.dataset.cursor as CursorVariant) || 'pointer';
        setVariant(nextVar);
        setLabel(cursorEl.dataset.cursorLabel || '');
      } else if (target?.closest('a, button, [role="button"], input, textarea')) {
        setVariant('pointer');
        setLabel('');
      } else {
        setVariant('default');
        setLabel('');
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      cancelAnimationFrame(rafId);
    };
  }, [visible]);

  if (!enabled) return null;

  const ringSize =
    variant === 'project'
      ? 'w-20 h-20 border-[#7952A0]/80 bg-[#7952A0]/15 backdrop-blur-sm'
      : variant === 'portrait'
      ? 'w-16 h-16 border-[#C0C0C0]/80 bg-[#7952A0]/10'
      : variant === 'magnetic' || variant === 'pointer'
      ? 'w-12 h-12 border-[#7952A0]/70 bg-[#7952A0]/10'
      : 'w-9 h-9 border-[#C0C0C0]/40 bg-transparent';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Subtle atmospheric cursor lighting */}
      <div
        ref={glowRef}
        className="fixed left-0 top-0 h-64 w-64 rounded-full opacity-25 blur-3xl transition-opacity duration-500"
        style={{
          background: 'radial-gradient(circle, rgba(121, 82, 160, 0.38) 0%, transparent 70%)',
        }}
      />

      {/* Trailing outer ring */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,border-color,background-color] duration-200 ease-out ${ringSize} ${
          pressed ? 'scale-75' : 'scale-100'
        }`}
      >
        {label && (
          <span className="font-display text-[10px] font-medium uppercase tracking-[0.2em] text-[#F5F5F5]">
            {label}
          </span>
        )}
      </div>

      {/* Crisp inner dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-2 w-2 rounded-full transition-transform duration-150 ${
          variant === 'default' ? 'bg-[#F5F5F5]' : 'bg-[#7952A0] scale-125'
        }`}
      />
    </div>
  );
};
