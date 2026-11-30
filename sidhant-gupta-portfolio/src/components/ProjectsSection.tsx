import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Info, Layers, ShieldAlert, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { TiltCard } from './TiltCard';
import { soundEngine } from '../utils/soundEngine';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative bg-[#080808] py-24 sm:py-32">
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
          className="mb-16 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-display text-xs uppercase tracking-[0.34em] text-[#9B72C7]">
              04 / Flagship Engineering
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
              Things I&apos;ve Built
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm text-[#C0C0C0]/80">
            Interactive AI, Web3, and Cybersecurity prototypes engineered with transparent system
            boundaries and architecture-first thinking.
          </p>
        </motion.div>

        <div className="space-y-12">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.75, delay: idx * 0.1 }}
            >
              <TiltCard
                maxTilt={4}
                cursorType="project"
                cursorLabel="EXPLORE"
                className="group rounded-[2rem] border border-white/10 bg-[#111111]/90 p-6 sm:p-10 luxury-border"
              >
                {({ isHovered }) => (
                  <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                    {/* Visual Preview with Parallax Zoom */}
                    <div
                      className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#080808]">
                        <div className="aspect-[16/10] overflow-hidden">
                          <img
                            src={project.image}
                            alt={`${project.title} live interface preview`}
                            loading="lazy"
                            className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
                              isHovered ? 'scale-105' : 'scale-100'
                            }`}
                          />
                        </div>
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                          <span className="rounded-full border border-white/15 bg-[#080808]/80 px-3 py-1 font-display text-[10px] uppercase tracking-[0.2em] text-[#C0C0C0] backdrop-blur-md">
                            Project {project.index}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              soundEngine.playClick();
                              setSelectedProject(project);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#7952A0]/60 bg-[#7952A0]/25 px-3.5 py-1.5 font-display text-[11px] uppercase tracking-[0.14em] text-[#F5F5F5] backdrop-blur-md transition-colors hover:bg-[#7952A0]/45"
                          >
                            <Layers className="h-3.5 w-3.5" />
                            <span>Architecture</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div
                      className={`space-y-6 ${idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'} lg:col-span-6`}
                    >
                      <div>
                        <span className="font-display text-xs uppercase tracking-[0.26em] text-[#9B72C7]">
                          {project.category}
                        </span>
                        <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
                          {project.title}
                        </h3>
                      </div>

                      <p className="font-sans text-sm leading-relaxed text-[#C0C0C0] sm:text-base">
                        {project.description}
                      </p>

                      {/* Key Features */}
                      <div>
                        <p className="mb-2.5 font-display text-[11px] uppercase tracking-[0.2em] text-[#C0C0C0]/60">
                          Key Capabilities
                        </p>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {project.features.map((feat) => (
                            <div
                              key={feat}
                              className="flex items-center gap-2 text-xs text-[#E2E2E6]"
                            >
                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#7952A0]" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.flatMap((g) => g.items).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/10 bg-[#080808]/75 px-3 py-1 font-sans text-[11px] text-[#C0C0C0]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Honest Implementation Maturity Disclosure */}
                      <div className="flex items-start gap-2.5 rounded-2xl border border-[#7952A0]/30 bg-[#7952A0]/10 p-3.5 text-xs leading-relaxed text-[#C0C0C0]">
                        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#9B72C7]" />
                        <p>{project.maturityNote}</p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => soundEngine.playClick()}
                          className="inline-flex items-center gap-2 rounded-full border border-[#9B72C7]/60 bg-[#7952A0] px-6 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] transition-all hover:bg-[#8960B3]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>

                        {project.secondaryUrl ? (
                          <a
                            href={project.secondaryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => soundEngine.playClick()}
                            className="inline-flex items-center gap-2 rounded-full border border-[#C0C0C0]/25 bg-white/[0.04] px-6 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] transition-all hover:border-[#C0C0C0]/60"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>{project.secondaryLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playClick();
                              setSelectedProject(project);
                            }}
                            className="inline-flex items-center gap-2 rounded-full border border-[#C0C0C0]/25 bg-white/[0.04] px-6 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] transition-all hover:border-[#C0C0C0]/60"
                          >
                            <Info className="h-3.5 w-3.5" />
                            <span>{project.secondaryLabel}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive Project Architecture & Overview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[140] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#111111] p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                aria-label="Close project overview"
                onClick={() => setSelectedProject(null)}
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#C0C0C0] hover:text-[#F5F5F5]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-display text-xs uppercase tracking-[0.28em] text-[#9B72C7]">
                Architecture &amp; System Overview
              </span>
              <h3 className="mt-2 font-display text-3xl font-bold text-[#F5F5F5]">
                {selectedProject.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-[#C0C0C0]">
                {selectedProject.description}
              </p>

              {/* Architecture Flow Visualization */}
              <div className="mt-7 space-y-3">
                <p className="font-display text-xs uppercase tracking-[0.2em] text-[#C0C0C0]/60">
                  System Flow
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {selectedProject.architectureSteps.map((step) => (
                    <div
                      key={step.layer}
                      className="rounded-2xl border border-[#7952A0]/30 bg-[#080808]/80 p-4"
                    >
                      <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#9B72C7]">
                        {step.layer}
                      </p>
                      <p className="mt-2 font-sans text-xs leading-relaxed text-[#C0C0C0]">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grouped Tech Stack */}
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {selectedProject.techStack.map((group) => (
                  <div
                    key={group.group}
                    className="rounded-2xl border border-white/10 bg-[#080808]/60 p-4"
                  >
                    <p className="font-display text-[11px] uppercase tracking-[0.16em] text-[#C0C0C0]/60">
                      {group.group}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs text-[#F5F5F5]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <a
                  href={selectedProject.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#7952A0] px-6 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] hover:bg-[#8960B3]"
                >
                  <span>Open Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="font-display text-xs uppercase tracking-[0.18em] text-[#C0C0C0] hover:text-[#F5F5F5]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
