import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Feather, Film, Mic2, Pause, Play, Sparkles, Video } from 'lucide-react';
import { TiltCard } from './TiltCard';
import { soundEngine } from '../utils/soundEngine';

type CreativeTab = 'poetry' | 'music' | 'dance' | 'editing';

const TABS: { id: CreativeTab; label: string; icon: React.ReactNode; subtitle: string }[] = [
  {
    id: 'poetry',
    label: 'Poetry & Writing',
    icon: <Feather className="h-4 w-4" />,
    subtitle: 'Original verse, prose & literary reflections',
  },
  {
    id: 'music',
    label: 'Music & Rap',
    icon: <Mic2 className="h-4 w-4" />,
    subtitle: 'Original songwriting, cadence & rap composition',
  },
  {
    id: 'dance',
    label: 'Dance',
    icon: <Sparkles className="h-4 w-4" />,
    subtitle: 'Professional choreography & stage movement',
  },
  {
    id: 'editing',
    label: 'Video Editing',
    icon: <Film className="h-4 w-4" />,
    subtitle: 'Instagram Reels & YouTube Vlog storytelling',
  },
];

export const CreativeCornerSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CreativeTab>('poetry');
  const [previewPlaying, setPreviewPlaying] = useState(false);

  return (
    <section id="creative" className="relative overflow-hidden bg-[#080808] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C0C0C0]/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(121, 82, 160, 0.16) 0%, transparent 70%)' }}
      />

      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-display text-xs uppercase tracking-[0.34em] text-[#9B72C7]">
              07 / Creative Corner
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
              Beyond The Code
            </h2>
            <p className="mt-4 font-serif text-xl italic text-[#E2E2E6]">
              &ldquo;Technology is how I build. Creativity is how I express.&rdquo;
            </p>
          </div>

          {/* Interactive Discipline Selector */}
          <div className="flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveTab(tab.id);
                    setPreviewPlaying(false);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-display text-xs uppercase tracking-[0.14em] transition-all duration-300 ${
                    isActive
                      ? 'border-[#7952A0] bg-[#7952A0]/25 text-[#F5F5F5]'
                      : 'border-white/10 bg-[#111111] text-[#C0C0C0]/80 hover:border-white/25 hover:text-[#F5F5F5]'
                  }`}
                >
                  <span className="text-[#9B72C7]">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Cinematic Gallery Stage */}
        <AnimatePresence mode="wait">
          {activeTab === 'poetry' && (
            <motion.div
              key="poetry"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <TiltCard
                maxTilt={4}
                className="rounded-3xl border border-white/10 bg-[#111111]/90 p-8 sm:p-10 lg:col-span-7 luxury-border"
              >
                <span className="font-display text-xs uppercase tracking-[0.26em] text-[#9B72C7]">
                  Literary Space
                </span>
                <h3 className="mt-3 font-serif text-3xl italic text-[#F5F5F5] sm:text-4xl">
                  Poetry &amp; Creative Writing
                </h3>
                <p className="mt-4 font-sans text-sm leading-relaxed text-[#C0C0C0]">
                  A dedicated sanctuary for original poetry, reflective prose, and literary
                  expressions — bridging emotional storytelling with quiet minimalist typography.
                </p>
                <div className="mt-8 rounded-2xl border border-dashed border-[#C0C0C0]/20 bg-[#080808]/60 p-6">
                  <p className="font-display text-xs uppercase tracking-[0.2em] text-[#9B72C7]">
                    Archive Slot Ready
                  </p>
                  <p className="mt-2 font-serif italic text-base text-[#C0C0C0]/85">
                    Original manuscripts and curated poetry pieces will be published here directly
                    by Sidhant Gupta.
                  </p>
                </div>
              </TiltCard>

              <div className="grid grid-cols-1 gap-6 lg:col-span-5">
                {['Original Verse Archive', 'Spoken & Reflective Essays'].map((slot) => (
                  <TiltCard
                    key={slot}
                    maxTilt={5}
                    className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111111]/75 p-6 luxury-border"
                  >
                    <div className="flex items-center justify-between">
                      <Feather className="h-5 w-5 text-[#9B72C7]" />
                      <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-[#C0C0C0]/60">
                        Placeholder
                      </span>
                    </div>
                    <div className="mt-5">
                      <h4 className="font-display text-lg font-semibold text-[#F5F5F5]">{slot}</h4>
                      <p className="mt-1.5 font-sans text-xs text-[#C0C0C0]/75">
                        Reserved for upcoming verified literary pieces — no synthetic filler works.
                      </p>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'music' && (
            <motion.div
              key="music"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <TiltCard
                maxTilt={4}
                className="rounded-3xl border border-white/10 bg-[#111111]/90 p-8 sm:p-10 lg:col-span-7 luxury-border"
              >
                <span className="font-display text-xs uppercase tracking-[0.26em] text-[#9B72C7]">
                  Audio Showcase
                </span>
                <h3 className="mt-3 font-display text-3xl font-bold text-[#F5F5F5]">
                  Music &amp; Rap Composition
                </h3>
                <p className="mt-4 font-sans text-sm leading-relaxed text-[#C0C0C0]">
                  Original songwriting and rap compositions built on rhythmic cadence, lyricism,
                  and personal storytelling.
                </p>

                {/* Audio Player Placeholder Deck */}
                <div className="mt-8 rounded-2xl border border-[#7952A0]/35 bg-[#080808]/85 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setPreviewPlaying((p) => !p);
                        }}
                        aria-label="Toggle audio deck preview state"
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-[#9B72C7]/60 bg-[#7952A0]/25 text-[#F5F5F5] transition-transform hover:scale-105"
                      >
                        {previewPlaying ? (
                          <Pause className="h-5 w-5" />
                        ) : (
                          <Play className="ml-0.5 h-5 w-5" />
                        )}
                      </button>
                      <div>
                        <p className="font-display text-sm font-semibold text-[#F5F5F5]">
                          Audio Player Deck — Upload Slot
                        </p>
                        <p className="font-sans text-xs text-[#C0C0C0]/70">
                          {previewPlaying
                            ? 'Awaiting original .mp3 / .wav master upload'
                            : 'Ready for future original track uploads'}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1 font-display text-[10px] uppercase tracking-widest text-[#C0C0C0]/65">
                      00:00 / --:--
                    </span>
                  </div>

                  {/* Subtle waveform bars */}
                  <div className="mt-5 flex h-10 items-end gap-1.5">
                    {[35, 62, 48, 82, 54, 70, 90, 44, 66, 78, 52, 85, 60, 40, 72, 50, 68, 42].map(
                      (h, i) => (
                        <motion.span
                          key={i}
                          animate={
                            previewPlaying
                              ? { height: [`${h * 0.4}%`, `${h}%`, `${h * 0.5}%`] }
                              : { height: `${h * 0.45}%` }
                          }
                          transition={{
                            duration: 0.9,
                            repeat: previewPlaying ? Infinity : 0,
                            delay: i * 0.05,
                          }}
                          className="flex-1 rounded-full bg-gradient-to-t from-[#7952A0] to-[#C0C0C0]/70"
                        />
                      )
                    )}
                  </div>
                </div>
              </TiltCard>

              <div className="grid grid-cols-1 gap-6 lg:col-span-5">
                {['Original Songwriting Vault', 'Rap Bars & Studio Sessions'].map((slot) => (
                  <TiltCard
                    key={slot}
                    maxTilt={5}
                    className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111111]/75 p-6 luxury-border"
                  >
                    <div className="flex items-center justify-between">
                      <Mic2 className="h-5 w-5 text-[#9B72C7]" />
                      <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-[#C0C0C0]/60">
                        Audio Slot
                      </span>
                    </div>
                    <div className="mt-5">
                      <h4 className="font-display text-lg font-semibold text-[#F5F5F5]">{slot}</h4>
                      <p className="mt-1.5 font-sans text-xs text-[#C0C0C0]/75">
                        Placeholder card configured for audio attachment when tracks are uploaded.
                      </p>
                    </div>
                  </TiltCard>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'dance' && (
            <motion.div
              key="dance"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              {[
                {
                  title: 'Stage & Choreography Showcase',
                  format: 'Embedded Video Placeholder — 16:9',
                  note: 'Reserved for live stage performance footage and choreography reels.',
                },
                {
                  title: 'Freestyle & Studio Movement',
                  format: 'Video Thumbnail Placeholder — 9:16 / 16:9',
                  note: 'Reserved for studio dance clips and rhythm synchronization showcases.',
                },
              ].map((card) => (
                <TiltCard
                  key={card.title}
                  maxTilt={5}
                  className="rounded-3xl border border-white/10 bg-[#111111]/85 p-6 luxury-border"
                >
                  <div className="flex aspect-video flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#080808]/80 p-6 text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#7952A0]/50 bg-[#7952A0]/20 text-[#9B72C7]">
                      <Video className="h-6 w-6" />
                    </div>
                    <p className="mt-4 font-display text-xs uppercase tracking-[0.2em] text-[#C0C0C0]">
                      {card.format}
                    </p>
                    <p className="mt-1 font-sans text-xs text-[#C0C0C0]/60">
                      Embed slot ready for verified dance performance media
                    </p>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#F5F5F5]">
                    {card.title}
                  </h3>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#C0C0C0]/80">
                    {card.note}
                  </p>
                </TiltCard>
              ))}
            </motion.div>
          )}

          {activeTab === 'editing' && (
            <motion.div
              key="editing"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
              <TiltCard
                maxTilt={5}
                className="rounded-3xl border border-white/10 bg-[#111111]/85 p-6 luxury-border"
              >
                <div className="flex aspect-video flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#080808]/80 p-6 text-center">
                  <Film className="h-8 w-8 text-[#9B72C7]" />
                  <p className="mt-3 font-display text-xs uppercase tracking-[0.22em] text-[#C0C0C0]">
                    YouTube Vlog Editing — 16:9 Showcase Slot
                  </p>
                  <p className="mt-1 font-sans text-xs text-[#C0C0C0]/60">
                    Ready for narrative vlog cuts &amp; color-graded sequences
                  </p>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#F5F5F5]">
                  YouTube Vlog Editing
                </h3>
                <p className="mt-2 font-sans text-xs leading-relaxed text-[#C0C0C0]/80">
                  Long-form narrative editing focused on pacing, sound layering, and atmospheric
                  visual flow.
                </p>
              </TiltCard>

              <TiltCard
                maxTilt={5}
                className="rounded-3xl border border-white/10 bg-[#111111]/85 p-6 luxury-border"
              >
                <div className="flex aspect-video flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#080808]/80 p-6 text-center">
                  <Film className="h-8 w-8 text-[#C0C0C0]" />
                  <p className="mt-3 font-display text-xs uppercase tracking-[0.22em] text-[#C0C0C0]">
                    Instagram Reel Editing — 9:16 Vertical Slot
                  </p>
                  <p className="mt-1 font-sans text-xs text-[#C0C0C0]/60">
                    Ready for beat-synced vertical reels &amp; kinetic transitions
                  </p>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#F5F5F5]">
                  Instagram Reel Editing
                </h3>
                <p className="mt-2 font-sans text-xs leading-relaxed text-[#C0C0C0]/80">
                  Short-form high-retention vertical edits combining musicality with sharp visual
                  hooks.
                </p>
              </TiltCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
