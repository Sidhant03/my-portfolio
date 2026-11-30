import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, RotateCcw, Menu, X } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'services', label: 'Services' },
  { id: 'creative', label: 'Creative Corner' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  visible: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onReplayIntro: () => void;
  onNavigate: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  visible,
  soundEnabled,
  onToggleSound,
  onReplayIntro,
  onNavigate,
}) => {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleEntry?.target?.id) {
          setActiveId(visibleEntry.target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [visible]);

  const handleLinkClick = (id: string) => {
    soundEngine.playClick();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 lg:px-10 pointer-events-none"
    >
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto flex max-w-7xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-500 ${
          scrolled
            ? 'border-white/12 bg-[#0b0b0d]/85 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl'
            : 'border-white/8 bg-[#111111]/55 backdrop-blur-md'
        }`}
      >
        {/* Brand mark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 text-left group"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#7952A0]/60 bg-[#7952A0]/15 font-display text-xs font-bold tracking-wider text-[#F5F5F5] transition-colors group-hover:bg-[#7952A0]/35">
            SG
          </span>
          <span className="hidden sm:inline font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F5F5]">
            Sidhant<span className="text-[#9B72C7]">.</span>
          </span>
        </button>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative rounded-full px-3 py-1.5 font-sans text-xs tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-[#F5F5F5]' : 'text-[#C0C0C0]/75 hover:text-[#F5F5F5]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#7952A0]/45 bg-[#7952A0]/20"
                    />
                  )}
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onReplayIntro();
            }}
            title="Replay cinematic intro"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#C0C0C0] transition-all hover:border-[#7952A0]/60 hover:text-[#F5F5F5]"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Intro</span>
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
            title={soundEnabled ? 'Sound On' : 'Sound Off (Muted by default)'}
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
              soundEnabled
                ? 'border-[#7952A0]/70 bg-[#7952A0]/25 text-[#F5F5F5]'
                : 'border-white/10 bg-white/[0.03] text-[#C0C0C0] hover:border-white/25 hover:text-[#F5F5F5]'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#F5F5F5] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto mx-auto mt-3 max-w-md rounded-3xl border border-white/12 bg-[#111111]/95 p-5 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-left text-xs font-medium tracking-wide transition-colors ${
                      isActive
                        ? 'border border-[#7952A0]/60 bg-[#7952A0]/20 text-[#F5F5F5]'
                        : 'border border-white/5 bg-white/[0.02] text-[#C0C0C0] hover:text-[#F5F5F5]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onReplayIntro();
                }}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C0C0C0] hover:text-[#F5F5F5]"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#9B72C7]" />
                <span>Replay Intro</span>
              </button>
              <span className="text-[11px] text-[#C0C0C0]/50">Sidhant Gupta</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
