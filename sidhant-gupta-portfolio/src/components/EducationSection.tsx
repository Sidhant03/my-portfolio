import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="relative bg-[#080808] py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C0C0C0]/15 to-transparent"
      />

      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#9B72C7]">
            02 / Academic Foundation
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
            Education
          </h2>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative pl-8 sm:pl-12">
          {/* Animated Vertical Spine */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ originY: 0 }}
            aria-hidden="true"
            className="absolute left-3 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#7952A0] via-[#C0C0C0]/40 to-transparent sm:left-5"
          />

          <div className="space-y-10">
            {EDUCATION_TIMELINE.map((edu, index) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="relative"
              >
                {/* Timeline Node */}
                <div className="absolute -left-[29px] top-6 flex h-6 w-6 items-center justify-center rounded-full border border-[#7952A0] bg-[#080808] shadow-[0_0_20px_rgba(121,82,160,0.6)] sm:-left-[37px]">
                  <span className="h-2 w-2 rounded-full bg-[#9B72C7]" />
                </div>

                <TiltCard
                  maxTilt={4}
                  className="rounded-3xl border border-white/10 bg-[#111111]/85 p-6 sm:p-8 luxury-border"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#7952A0]/40 bg-[#7952A0]/15 text-[#9B72C7]">
                        {edu.id === 'college' ? (
                          <GraduationCap className="h-6 w-6" />
                        ) : (
                          <BookOpen className="h-6 w-6" />
                        )}
                      </div>
                      <div>
                        <span className="font-display text-xs uppercase tracking-[0.22em] text-[#9B72C7]">
                          {edu.period}
                        </span>
                        <h3 className="mt-1 font-display text-xl font-bold text-[#F5F5F5] sm:text-2xl">
                          {edu.institution}
                        </h3>
                        <p className="mt-1 font-sans text-sm text-[#C0C0C0]">{edu.credential}</p>
                      </div>
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-display text-[11px] uppercase tracking-[0.16em] text-[#C0C0C0]">
                      {edu.status}
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
                    {edu.details.map((detail) => (
                      <div
                        key={detail.label}
                        className="rounded-2xl border border-white/5 bg-[#080808]/60 px-4 py-3"
                      >
                        <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-[#C0C0C0]/60">
                          {detail.label}
                        </p>
                        <p className="mt-1 font-display text-sm font-semibold text-[#F5F5F5]">
                          {detail.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
