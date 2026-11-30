import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, ArrowRight } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

type IntroStage =
  | 'preload'
  | 'ai-builder'
  | 'design-thinker'
  | 'creative-writer'
  | 'curtain'
  | 'welcome'
  | 'done';

interface CinematicIntroProps {
  onCurtainStart: () => void;
  onComplete: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const CREATIVE_WRITER_TEXT = 'CREATIVE WRITER.';

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  onCurtainStart,
  onComplete,
  soundEnabled,
  onToggleSound,
}) => {
  const [stage, setStage] = useState<IntroStage>('preload');
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const handleSkip = () => {
    clearAllTimers();
    soundEngine.playClick();
    sessionStorage.setItem('sg_intro_seen', 'true');
    if (dontShowAgain) {
      localStorage.setItem('sg_skip_intro_permanently', 'true');
    }
    onCurtainStart();
    setStage('done');
    onComplete();
  };

  useEffect(() => {
    let cancelled = false;

    const preloadAssets = async () => {
      const imagePromise = new Promise<void>((resolve) => {
        const img = new Image();
        img.src = '/images/profile.jpg';
        if (img.complete) resolve();
        else {
          img.onload = () => resolve();
          img.onerror = () => resolve();
        }
      });

      const fontsPromise =
        typeof document !== 'undefined' && document.fonts
          ? document.fonts.ready.then(() => undefined).catch(() => undefined)
          : Promise.resolve();

      // Never hold the visitor unnecessarily — cap preload wait at 1.2s
      await Promise.race([
        Promise.all([imagePromise, fontsPromise]),
        new Promise<void>((resolve) => setTimeout(resolve, 1200)),
      ]);

      if (cancelled) return;

      const schedule = (fn: () => void, ms: number) => {
        const id = window.setTimeout(fn, ms);
        timersRef.current.push(id);
      };

      // ~6.4 seconds total sequence across Scenes 2 -> 6
      setStage('ai-builder');
      soundEngine.playTransition(261.63);

      // Hold AI BUILDER ~1.25s + fade gap 0.35s
      schedule(() => {
        setStage('design-thinker');
        soundEngine.playTransition(311.13);
      }, 1550);

      // Hold DESIGN THINKER ~1.25s + fade gap 0.35s
      schedule(() => {
        setStage('creative-writer');
        soundEngine.playTransition(392.0);
      }, 3150);

      // Hold CREATIVE WRITER ~1.45s -> start Curtain Reveal
      schedule(() => {
        setStage('curtain');
        onCurtainStart();
        soundEngine.playCurtainWhoosh();
      }, 4850);

      // Curtain finishes opening (~1.05s) -> Grand Welcome text
      schedule(() => {
        setStage('welcome');
      }, 5850);

      // Welcome text dissolves cleanly into homepage (~1.25s)
      schedule(() => {
        sessionStorage.setItem('sg_intro_seen', 'true');
        setStage('done');
        onComplete();
      }, 7150);
    };

    void preloadAssets();

    return () => {
      cancelled = true;
      clearAllTimers();
    };
  }, [onComplete, onCurtainStart]);

  if (stage === 'done') return null;

  const showBlackBackdrop =
    stage === 'preload' ||
    stage === 'ai-builder' ||
    stage === 'design-thinker' ||
    stage === 'creative-writer';

  return (
    <div
      aria-label="Cinematic identity introduction"
      className="fixed inset-0 z-[100] overflow-hidden pointer-events-auto"
    >
      {/* Top Bar Controls during intro (Preload through Curtain) */}
      {stage !== 'welcome' && (
        <div className="fixed inset-x-0 top-0 z-[130] flex items-center justify-between px-6 py-6 sm:px-10">
          {/* Optional Sound Toggle — disabled by default */}
          <button
            type="button"
            onClick={onToggleSound}
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-[#111111]/70 px-3.5 py-1.5 text-xs tracking-[0.14em] text-[#C0C0C0] backdrop-blur-md transition-all duration-300 hover:border-[#7952A0]/60 hover:text-[#F5F5F5]"
          >
            {soundEnabled ? (
              <Volume2 className="h-3.5 w-3.5 text-[#7952A0]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[#C0C0C0]/70" />
            )}
            <span className="uppercase">{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </button>

          {/* Skip Intro + Remember preference */}
          <div className="flex items-center gap-4">
            <label className="hidden sm:flex cursor-pointer items-center gap-2 text-[11px] tracking-[0.12em] text-[#C0C0C0]/60 transition-colors hover:text-[#C0C0C0]">
              <input
                type="checkbox"
                checked={dontShowAgain}
                onChange={(e) => setDontShowAgain(e.target.checked)}
                className="h-3 w-3 accent-[#7952A0] rounded border-white/20 bg-transparent"
              />
              <span className="uppercase">Remember skip</span>
            </label>
            <button
              type="button"
              onClick={handleSkip}
              className="group flex items-center gap-2 rounded-full border border-[#C0C0C0]/20 bg-[#111111]/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#C0C0C0] backdrop-blur-md transition-all duration-300 hover:border-[#C0C0C0]/60 hover:text-[#F5F5F5]"
            >
              <span>Skip Intro</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      )}

      {/* SCENES 1–4: Matte Black Canvas + Ambient Lighting + Identity Reveals */}
      {showBlackBackdrop && (
        <div className="absolute inset-0 z-[110] flex items-center justify-center bg-[#080808]">
          {/* Subtle ambient dark-purple & metallic lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(121, 82, 160, 0.16) 0%, rgba(17, 17, 17, 0.45) 45%, #080808 80%)',
            }}
          />

          {/* SCENE 1: Minimal Premium Loading Indicator */}
          <AnimatePresence mode="wait">
            {stage === 'preload' && (
              <motion.div
                key="scene-preload"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, filter: 'blur(8px)' }}
                transition={{ duration: 0.35 }}
                className="relative z-10 flex flex-col items-center gap-4"
              >
                <div className="h-9 w-9 rounded-full border border-[#C0C0C0]/20 border-t-[#7952A0] animate-spin" />
                <span className="font-display text-[11px] uppercase tracking-[0.35em] text-[#C0C0C0]/70">
                  Initializing Experience
                </span>
              </motion.div>
            )}

            {/* SCENE 2: AI BUILDER. (Blur-to-focus + purple rim light) */}
            {stage === 'ai-builder' && (
              <motion.div
                key="scene-ai-builder"
                initial={{ opacity: 0, scale: 0.9, filter: 'blur(22px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.06, filter: 'blur(14px)' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 px-6 text-center"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-44 w-[90vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(121, 82, 160, 0.48) 0%, transparent 72%)',
                  }}
                />
                <p className="mb-3 font-sans text-[11px] uppercase tracking-[0.42em] text-[#C0C0C0]/60">
                  01 / Identity
                </p>
                <h1 className="font-display text-5xl font-bold tracking-[0.12em] text-[#F5F5F5] sm:text-7xl md:text-8xl lg:text-9xl drop-shadow-[0_0_35px_rgba(121,82,160,0.55)]">
                  AI BUILDER.
                </h1>
              </motion.div>
            )}

            {/* SCENE 3: DESIGN THINKER. (Vertical depth & perspective) */}
            {stage === 'design-thinker' && (
              <motion.div
                key="scene-design-thinker"
                initial={{ opacity: 0, y: 46, rotateX: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                exit={{ opacity: 0, y: -36, rotateX: -12, filter: 'blur(10px)' }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                style={{ perspective: 900 }}
                className="relative z-10 px-6 text-center"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-44 w-[90vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(192, 192, 192, 0.22) 0%, rgba(121, 82, 160, 0.25) 45%, transparent 75%)',
                  }}
                />
                <p className="mb-3 font-sans text-[11px] uppercase tracking-[0.42em] text-[#C0C0C0]/60">
                  02 / Perspective
                </p>
                <h1 className="font-display text-4xl font-bold tracking-[0.14em] text-[#F5F5F5] sm:text-7xl md:text-8xl lg:text-9xl">
                  DESIGN <span className="text-silver-gradient">THINKER.</span>
                </h1>
              </motion.div>
            )}

            {/* SCENE 4: CREATIVE WRITER. (Letter-by-letter reveal + metallic lighting) */}
            {stage === 'creative-writer' && (
              <motion.div
                key="scene-creative-writer"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, filter: 'blur(12px)', scale: 0.98 }}
                transition={{ duration: 0.55 }}
                className="relative z-10 px-6 text-center"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-44 w-[90vw] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(192, 192, 192, 0.3) 0%, transparent 72%)',
                  }}
                />
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="mb-3 font-sans text-[11px] uppercase tracking-[0.42em] text-[#C0C0C0]/60"
                >
                  03 / Expression
                </motion.p>
                <h1
                  aria-label={CREATIVE_WRITER_TEXT}
                  className="font-serif italic text-4xl font-semibold tracking-[0.09em] text-[#F5F5F5] sm:text-7xl md:text-8xl lg:text-[7.5rem]"
                >
                  {CREATIVE_WRITER_TEXT.split('').map((char, idx) => (
                    <motion.span
                      key={`${char}-${idx}`}
                      initial={{ opacity: 0, filter: 'blur(10px)', y: 12 }}
                      animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.038,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block text-silver-gradient"
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                  ))}
                </h1>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* SCENE 5: CINEMATIC TWO-PANEL CURTAIN REVEAL */}
      {stage === 'curtain' && (
        <div className="pointer-events-none fixed inset-0 z-[120] overflow-hidden perspective-1000">
          {/* Upper Curtain Panel */}
          <motion.div
            initial={{ y: '0%', rotateX: 0 }}
            animate={{ y: '-105%', rotateX: 6 }}
            transition={{ duration: 1.05, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 origin-top bg-[#080808] shadow-[0_30px_90px_rgba(0,0,0,0.95)]"
          >
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#7952A0] to-transparent shadow-[0_0_25px_rgba(121,82,160,0.9)]" />
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background: 'linear-gradient(180deg, #080808 60%, rgba(121, 82, 160, 0.14) 100%)',
              }}
            />
          </motion.div>

          {/* Lower Curtain Panel */}
          <motion.div
            initial={{ y: '0%', rotateX: 0 }}
            animate={{ y: '105%', rotateX: -6 }}
            transition={{ duration: 1.05, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 origin-bottom bg-[#080808] shadow-[0_-30px_90px_rgba(0,0,0,0.95)]"
          >
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C0C0C0]/80 to-transparent shadow-[0_0_25px_rgba(192,192,192,0.7)]" />
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background: 'linear-gradient(0deg, #080808 60%, rgba(121, 82, 160, 0.14) 100%)',
              }}
            />
          </motion.div>
        </div>
      )}

      {/* SCENE 6: GRAND HOMEPAGE REVEAL */}
      <AnimatePresence>
        {stage === 'welcome' && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(6px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{ duration: 0.45 }}
            className="pointer-events-none fixed inset-0 z-[115] flex items-center justify-center bg-[#080808]/45 px-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, filter: 'blur(12px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <p className="font-display text-xs uppercase tracking-[0.45em] text-[#C0C0C0]/80 mb-3">
                Entering
              </p>
              <h2 className="font-display text-xl font-semibold tracking-[0.22em] text-[#F5F5F5] sm:text-3xl md:text-4xl">
                WELCOME TO <span className="text-[#9B72C7]">SIDHANT GUPTA&apos;S</span> DIGITAL WORLD.
              </h2>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
