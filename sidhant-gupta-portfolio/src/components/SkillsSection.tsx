import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Cpu, Palette, Music2 } from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';
import { TiltCard } from './TiltCard';
import { soundEngine } from '../utils/soundEngine';

const CATEGORY_ICONS: Record<SkillCategory['id'], React.ReactNode> = {
  programming: <Code2 className="h-4 w-4" />,
  'ai-dev': <Cpu className="h-4 w-4" />,
  'design-media': <Palette className="h-4 w-4" />,
  creative: <Music2 className="h-4 w-4" />,
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategory['id']>('all');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative bg-[#080808] py-24 sm:py-32">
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
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end"
        >
          <div>
            <p className="font-display text-xs uppercase tracking-[0.34em] text-[#9B72C7]">
              03 / Capabilities
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
              Skills &amp; Expertise
            </h2>
          </div>

          {/* Interactive Category Filters */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSelectedCategory('all');
              }}
              className={`rounded-full border px-4 py-2 font-display text-xs uppercase tracking-[0.16em] transition-all duration-300 ${
                selectedCategory === 'all'
                  ? 'border-[#7952A0] bg-[#7952A0]/25 text-[#F5F5F5]'
                  : 'border-white/10 bg-[#111111] text-[#C0C0C0]/80 hover:border-white/25 hover:text-[#F5F5F5]'
              }`}
            >
              All Domains
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedCategory(cat.id);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-display text-xs uppercase tracking-[0.14em] transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'border-[#7952A0] bg-[#7952A0]/25 text-[#F5F5F5]'
                    : 'border-white/10 bg-[#111111] text-[#C0C0C0]/80 hover:border-white/25 hover:text-[#F5F5F5]'
                }`}
              >
                <span className="text-[#9B72C7]">{CATEGORY_ICONS[cat.id]}</span>
                <span>{cat.label.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Categories Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-14 space-y-14"
          >
            {visibleCategories.map((category) => (
              <div key={category.id}>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#7952A0]/40 bg-[#7952A0]/15 text-[#9B72C7]">
                      {CATEGORY_ICONS[category.id]}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
                        {category.label}
                      </h3>
                      <p className="font-sans text-xs text-[#C0C0C0]/70">{category.tagline}</p>
                    </div>
                  </div>
                  <span className="font-display text-xs tracking-[0.26em] text-[#C0C0C0]/45">
                    CAT / {category.code}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {category.items.map((skill, idx) => {
                    const isFocused = hoveredSkill === skill.name;
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.3) }}
                        onMouseEnter={() => setHoveredSkill(skill.name)}
                        onMouseLeave={() => setHoveredSkill(null)}
                      >
                        <TiltCard
                          maxTilt={9}
                          className="h-full rounded-2xl border border-white/10 bg-[#111111]/85 p-5 transition-colors duration-300 luxury-border"
                        >
                          <div className="relative z-10 flex h-full flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#9B72C7]">
                                  {skill.focus}
                                </span>
                                {/* Animated signal indicator — no invented percentages */}
                                <span className="flex items-center gap-1" aria-hidden="true">
                                  <span
                                    className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                                      isFocused ? 'bg-[#9B72C7]' : 'bg-[#C0C0C0]/40'
                                    }`}
                                  />
                                  <span
                                    className={`h-1.5 w-3 rounded-full transition-all duration-300 ${
                                      isFocused ? 'w-5 bg-[#7952A0]' : 'bg-[#C0C0C0]/20'
                                    }`}
                                  />
                                </span>
                              </div>
                              <h4 className="mt-2.5 font-display text-lg font-semibold text-[#F5F5F5]">
                                {skill.name}
                              </h4>
                            </div>

                            <p className="mt-3 font-sans text-xs leading-relaxed text-[#C0C0C0]/80">
                              {skill.description}
                            </p>
                          </div>
                        </TiltCard>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
