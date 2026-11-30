import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Award, Calendar, MapPin, Mountain, Trophy, Users, X, ZoomIn } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { TiltCard } from './TiltCard';
import { soundEngine } from '../utils/soundEngine';

const TrophyScene = lazy(() => import('./TrophyScene'));

const AnimatedCounter: React.FC<{ target: number; suffix?: string }> = ({ target, suffix = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      start = Math.round(eased * target);
      setCount(start);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const AchievementsSection: React.FC = () => {
  const [passZoomed, setPassZoomed] = useState(false);

  const featured = ACHIEVEMENTS[0];
  const others = ACHIEVEMENTS.slice(1);

  return (
    <section id="achievements" className="relative bg-[#080808] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C0C0C0]/15 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#9B72C7]">
            05 / Hackathons &amp; Milestones
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
            Building, Competing &amp; Learning
          </h2>
        </motion.div>

        {/* Featured Achievement 01: ORBIAN — First Runner-Up */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <TiltCard
            maxTilt={3.5}
            className="relative overflow-hidden rounded-[2rem] border border-[#7952A0]/45 bg-gradient-to-br from-[#15111c] via-[#111111] to-[#0b0b0e] p-7 sm:p-11 shadow-[0_30px_90px_-30px_rgba(121,82,160,0.45)]"
          >
            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-5">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#9B72C7]/50 bg-[#7952A0]/25 px-4 py-1.5">
                  <Trophy className="h-4 w-4 text-[#E2E2E6]" />
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F5F5]">
                    {featured.rankBadge}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-3xl font-bold text-[#F5F5F5] sm:text-5xl">
                    {featured.title}
                  </h3>
                  <p className="mt-2 font-sans text-sm text-[#C0C0C0]">
                    Organizer: <span className="text-[#F5F5F5]">{featured.organizer}</span>
                  </p>
                </div>

                <p className="max-w-2xl font-sans text-sm leading-relaxed text-[#C0C0C0] sm:text-base">
                  {featured.summary}
                </p>

                {/* Competition Animated Statistics */}
                <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-[#080808]/75 p-4">
                    <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#C0C0C0]/60">
                      Position
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#F5F5F5]">
                      1st Runner-Up
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#080808]/75 p-4">
                    <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#C0C0C0]/60">
                      Competing Teams
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-[#9B72C7]">
                      <AnimatedCounter target={717} /> Teams
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#080808]/75 p-4">
                    <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#C0C0C0]/60">
                      Featured Project
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-silver-gradient">
                      {featured.projectUsed}
                    </p>
                  </div>
                </div>
              </div>

              {/* 3D Trophy Interactive Sculpture */}
              <div className="flex flex-col items-center justify-center lg:col-span-4">
                <div className="relative flex flex-col items-center rounded-3xl border border-white/10 bg-[#080808]/60 p-4">
                  <Suspense
                    fallback={
                      <div className="flex h-44 w-44 items-center justify-center">
                        <Trophy className="h-14 w-14 text-[#9B72C7]" />
                      </div>
                    }
                  >
                    <TrophyScene />
                  </Suspense>
                  <span className="mt-1 font-display text-[10px] uppercase tracking-[0.26em] text-[#C0C0C0]/70">
                    Interactive 3D Trophy
                  </span>
                </div>
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Timeline Achievements 02 & 03 */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {others.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.12 }}
            >
              <TiltCard
                maxTilt={4.5}
                className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#111111]/85 p-7 luxury-border"
              >
                <div className="relative z-10 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#7952A0]/45 bg-[#7952A0]/15 px-3.5 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F5F5F5]">
                      {item.id === 'hack-in-hills' ? (
                        <Mountain className="h-3.5 w-3.5 text-[#9B72C7]" />
                      ) : (
                        <Award className="h-3.5 w-3.5 text-[#9B72C7]" />
                      )}
                      {item.rankBadge}
                    </span>
                    <span className="font-display text-xs text-[#C0C0C0]/60">
                      0{idx + 2}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                      {item.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#C0C0C0]/80">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-[#9B72C7]" />
                        {item.organizer}
                      </span>
                      {item.venue && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#9B72C7]" />
                          {item.venue}
                        </span>
                      )}
                      {item.date && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#9B72C7]" />
                          {item.date}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Key stat banner */}
                  <div className="rounded-2xl border border-white/10 bg-[#080808]/75 px-4 py-3">
                    <p className="font-display text-sm font-semibold text-[#F5F5F5]">
                      {item.id === 'hack-in-hills' ? (
                        <>
                          Top <AnimatedCounter target={500} /> Builder among{' '}
                          <AnimatedCounter target={10000} suffix="+" /> Registrations
                        </>
                      ) : (
                        <>
                          28th Position (Top 30 Finalist) out of{' '}
                          <AnimatedCounter target={115} /> Teams
                        </>
                      )}
                    </p>
                  </div>

                  <p className="font-sans text-sm leading-relaxed text-[#C0C0C0]">
                    {item.summary}
                  </p>

                  {/* Hack in Hills Official Builder Pass Visual & Phrases */}
                  {item.image && (
                    <div className="space-y-4">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setPassZoomed(true);
                        }}
                        className="group relative block w-full overflow-hidden rounded-2xl border border-white/15 bg-[#080808]"
                      >
                        <img
                          src={item.image}
                          alt="Hack in Hills '26 Official Top 500 Builder Pass — Sidhant Gupta"
                          loading="lazy"
                          className="h-64 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/85 via-black/15 to-transparent p-4">
                          <div className="text-left">
                            <p className="font-serif italic text-xs text-[#F5F5F5]">
                              &ldquo;Base camp cleared!&rdquo; &middot; &ldquo;Low oxygen, high
                              output.&rdquo;
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/70 px-3 py-1 text-[10px] uppercase tracking-wider text-[#F5F5F5]">
                            <ZoomIn className="h-3 w-3" />
                            View Pass
                          </span>
                        </div>
                      </button>

                      {item.builderIdentity && (
                        <div className="flex flex-wrap gap-2">
                          {item.builderIdentity.map((badge) => (
                            <span
                              key={badge}
                              className="rounded-full border border-[#7952A0]/40 bg-[#7952A0]/15 px-3 py-1 font-display text-[11px] text-[#E2E2E6]"
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                      )}

                      {item.partners && (
                        <p className="font-sans text-[11px] leading-relaxed text-[#C0C0C0]/65">
                          {item.partners.join(' • ')}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Hackometrics Journey list */}
                  {!item.image && (
                    <ul className="space-y-2.5 pt-1">
                      {item.highlights.map((step) => (
                        <li
                          key={step}
                          className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-[#080808]/60 px-3.5 py-2.5 text-xs text-[#E2E2E6]"
                        >
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9B72C7]" />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Builder Pass Lightbox */}
      <AnimatePresence>
        {passZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPassZoomed(false)}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#111111]"
            >
              <button
                type="button"
                aria-label="Close Builder Pass preview"
                onClick={() => setPassZoomed(false)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-[#F5F5F5] hover:bg-[#7952A0]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src="/images/hih-builder-pass.jpg"
                alt="Hack in Hills '26 Official Builder Pass"
                className="max-h-[85vh] w-auto object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
