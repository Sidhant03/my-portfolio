import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FLOATING_KEYWORDS } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const [activeKeyword, setActiveKeyword] = useState<string | null>(null);

  return (
    <section id="about" className="relative overflow-hidden bg-[#080808] py-24 sm:py-32">
      {/* Subtle section divider glow */}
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
          className="mb-14"
        >
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#9B72C7]">
            01 / Dual Identity
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
            A Little About Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Split — Visual Editorial Frame & Floating Keywords */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-4 shadow-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <img
                  src="/images/profile.jpg"
                  alt="Sidhant Gupta portrait"
                  loading="lazy"
                  className="h-full w-full object-cover object-top grayscale contrast-110 transition-all duration-700 hover:grayscale-0 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between border-t border-white/10 pt-3">
                  <div>
                    <p className="font-display text-xs uppercase tracking-[0.2em] text-[#C0C0C0]">
                      Engineer &times; Artist
                    </p>
                    <p className="font-serif italic text-sm text-[#F5F5F5]">
                      Narula Institute of Technology
                    </p>
                  </div>
                  <span className="rounded-full border border-[#7952A0]/50 bg-[#7952A0]/20 px-3 py-1 font-display text-[10px] uppercase tracking-widest text-[#F5F5F5]">
                    AI &amp; ML
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Floating Keywords */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {FLOATING_KEYWORDS.map((kw, index) => {
                const isActive = activeKeyword === kw;
                return (
                  <motion.button
                    key={kw}
                    type="button"
                    onMouseEnter={() => setActiveKeyword(kw)}
                    onMouseLeave={() => setActiveKeyword(null)}
                    animate={{ y: [0, index % 2 === 0 ? -4 : 4, 0] }}
                    transition={{
                      duration: 4 + (index % 3),
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`rounded-full border px-3.5 py-1.5 font-display text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
                      isActive
                        ? 'border-[#7952A0] bg-[#7952A0]/30 text-[#F5F5F5] shadow-[0_0_20px_rgba(121,82,160,0.45)]'
                        : 'border-white/10 bg-[#111111] text-[#C0C0C0]/80 hover:border-[#C0C0C0]/40 hover:text-[#F5F5F5]'
                    }`}
                  >
                    {kw}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Split — Exact Authentic Story */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="rounded-3xl border border-white/10 bg-[#111111]/70 p-7 sm:p-10 backdrop-blur-md space-y-5 text-[#C0C0C0] text-base leading-[1.85]">
              <p className="text-[#F5F5F5] text-lg font-medium leading-relaxed">
                I&apos;m <span className="text-[#9B72C7]">Sidhant Gupta</span>, an aspiring AI/ML
                Engineer currently pursuing B.Tech in Computer Science and Engineering (Artificial
                Intelligence &amp; Machine Learning) at Narula Institute of Technology.
              </p>

              <p>
                I have a growing foundation in <span className="text-[#F5F5F5]">Java</span>,{' '}
                <span className="text-[#F5F5F5]">C</span>,{' '}
                <span className="text-[#F5F5F5]">Python</span> and{' '}
                <span className="text-[#F5F5F5]">Data Structures &amp; Algorithms</span>, alongside
                an interest in Prompt Engineering, AI-powered development and Vibe Coding.
              </p>

              <p>
                Beyond programming, I&apos;m exploring UI/UX Design and Web Design, with a passion
                for creating intuitive and user-friendly digital experiences.
              </p>

              <p>
                I enjoy experimenting with emerging technologies, participating in hackathons,
                developing innovative projects and transforming ideas into practical solutions.
              </p>

              <div className="border-l-2 border-[#7952A0] pl-5 py-1 my-4">
                <p className="font-serif italic text-lg text-[#F5F5F5]">
                  &ldquo;But technology isn&apos;t my only world. I&apos;m also a writer, poet,
                  songwriter, rap composer and professional dancer.&rdquo;
                </p>
              </div>

              <p className="text-[#E2E2E6]">
                I believe creativity and technology complement each other, and I want to bring both
                together to build meaningful experiences.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
