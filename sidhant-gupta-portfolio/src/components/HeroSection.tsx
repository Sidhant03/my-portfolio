import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Github, Instagram, Linkedin, Sparkles } from 'lucide-react';
import { InteractivePortrait } from './InteractivePortrait';
import { MagneticButton } from './TiltCard';
import { SOCIAL_LINKS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const AmbientThreeScene = lazy(() => import('./AmbientThreeScene'));

interface HeroSectionProps {
  revealed: boolean;
  onNavigate: (id: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ revealed, onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!sectionRef.current || !portraitWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(portraitWrapRef.current, {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#080808] pt-28 pb-20 sm:pt-32"
    >
      {/* Lazy-loaded 3D Interactive Space */}
      <Suspense fallback={null}>
        <AmbientThreeScene />
      </Suspense>

      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-30 film-grain"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 z-0 h-[500px] w-[500px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(121, 82, 160, 0.22) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:gap-10">
        {/* Left Column — Typography & Narrative */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#C0C0C0]/15 bg-[#111111]/80 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#9B72C7]" />
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#C0C0C0]">
              Aspiring AI/ML Engineer | Developer | Creative Thinker
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
            animate={
              revealed
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0, y: 28, filter: 'blur(8px)' }
            }
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-bold uppercase leading-[0.94] tracking-[-0.02em] text-[#F5F5F5] sm:text-7xl xl:text-[5.5rem]"
          >
            SIDHANT
            <span className="block text-silver-gradient">GUPTA</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.75, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-2xl font-serif text-xl italic leading-relaxed text-[#E2E2E6] sm:text-2xl"
          >
            &ldquo;Building intelligent solutions at the intersection of Artificial Intelligence,
            Technology and Creativity.&rdquo;
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.75, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-xl font-sans text-sm leading-relaxed text-[#C0C0C0]/85 sm:text-base"
          >
            I&apos;m an aspiring AI/ML Engineer passionate about building AI-powered applications,
            exploring emerging technologies and transforming innovative ideas into functional
            products.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.75, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              type="button"
              onClick={() => onNavigate('projects')}
              className="group inline-flex items-center gap-3 rounded-full border border-[#9B72C7]/60 bg-[#7952A0] px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F5] shadow-[0_12px_35px_-10px_rgba(121,82,160,0.8)] transition-all duration-300 hover:bg-[#8960B3]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#C0C0C0]/25 bg-[#111111]/80 px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F5] backdrop-blur-md transition-all duration-300 hover:border-[#C0C0C0]/65 hover:bg-white/[0.06]"
            >
              <span>Let&apos;s Connect</span>
            </MagneticButton>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={revealed ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.68 }}
            className="mt-10 flex items-center gap-5"
          >
            <span className="font-sans text-[11px] uppercase tracking-[0.24em] text-[#C0C0C0]/55">
              Connect
            </span>
            <div className="h-px w-10 bg-[#C0C0C0]/20" />
            <div className="flex items-center gap-3">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sidhant Gupta on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#C0C0C0] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7952A0] hover:text-[#F5F5F5]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sidhant Gupta on GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#C0C0C0] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7952A0] hover:text-[#F5F5F5]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sidhant Gupta on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#C0C0C0] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7952A0] hover:text-[#F5F5F5]"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column — Signature Interactive Portrait */}
        <motion.div
          ref={portraitWrapRef}
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={revealed ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.94, y: 24 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <InteractivePortrait />
        </motion.div>
      </div>
    </section>
  );
};
