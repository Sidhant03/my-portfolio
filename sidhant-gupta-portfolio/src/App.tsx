import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { CinematicIntro } from './components/CinematicIntro';
import { MagneticCursor } from './components/MagneticCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ServicesSection } from './components/ServicesSection';
import { CreativeCornerSection } from './components/CreativeCornerSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { soundEngine } from './utils/soundEngine';

function shouldSkipInitialIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  if (localStorage.getItem('sg_skip_intro_permanently') === 'true') return true;
  if (sessionStorage.getItem('sg_intro_seen') === 'true') return true;
  return false;
}

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipInitialIntro());
  const [heroRevealed, setHeroRevealed] = useState<boolean>(() => shouldSkipInitialIntro());
  const [introKey, setIntroKey] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scrolling after intro finishes (or immediately if skipped)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Prevent background scrolling while black intro scenes are active
  useEffect(() => {
    if (showIntro && !heroRevealed) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro, heroRevealed]);

  const handleToggleSound = useCallback(() => {
    const next = soundEngine.toggle();
    setSoundEnabled(next);
  }, []);

  const handleCurtainStart = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setHeroRevealed(true);
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    sessionStorage.removeItem('sg_intro_seen');
    localStorage.removeItem('sg_skip_intro_permanently');
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0 });
    }
    setHeroRevealed(false);
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -20 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5]">
      <MagneticCursor />

      {showIntro && (
        <CinematicIntro
          key={introKey}
          onCurtainStart={handleCurtainStart}
          onComplete={handleIntroComplete}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />
      )}

      <Navbar
        visible={heroRevealed}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onReplayIntro={handleReplayIntro}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection revealed={heroRevealed} onNavigate={handleNavigate} />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <AchievementsSection />
        <ServicesSection />
        <CreativeCornerSection />
        <ContactSection />
      </main>

      <Footer onReplayIntro={handleReplayIntro} />
    </div>
  );
}

export default App;
