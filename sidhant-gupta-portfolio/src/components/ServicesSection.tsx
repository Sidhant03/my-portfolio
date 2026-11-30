import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Feather, Film, Globe, Layers, Server, Sparkles } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { TiltCard } from './TiltCard';

const ICON_MAP: Record<string, React.ReactNode> = {
  Cpu: <Cpu className="h-6 w-6" />,
  Sparkles: <Sparkles className="h-6 w-6" />,
  Layers: <Layers className="h-6 w-6" />,
  Server: <Server className="h-5 w-5" />,
  Globe: <Globe className="h-5 w-5" />,
  Feather: <Feather className="h-5 w-5" />,
  Film: <Film className="h-5 w-5" />,
};

export const ServicesSection: React.FC = () => {
  const primaryServices = SERVICES.filter((s) => s.priority === 'primary');
  const additionalServices = SERVICES.filter((s) => s.priority === 'additional');

  return (
    <section id="services" className="relative bg-[#080808] py-24 sm:py-32">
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
          className="mb-16 max-w-2xl"
        >
          <p className="font-display text-xs uppercase tracking-[0.34em] text-[#9B72C7]">
            06 / Offerings
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
            What I Can Bring to the Table
          </h2>
        </motion.div>

        {/* Prioritized Primary Services (Top 3) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {primaryServices.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <TiltCard
                maxTilt={6}
                className="flex h-full flex-col justify-between rounded-3xl border border-[#7952A0]/35 bg-gradient-to-b from-[#16131d] to-[#111111] p-7 sm:p-8 luxury-border"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#7952A0]/50 bg-[#7952A0]/20 text-[#9B72C7]">
                      {ICON_MAP[service.iconName]}
                    </div>
                    <span className="rounded-full border border-[#7952A0]/40 bg-[#7952A0]/15 px-3 py-1 font-display text-[10px] uppercase tracking-[0.18em] text-[#E2E2E6]">
                      Core Focus
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-[#F5F5F5]">
                    {service.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#C0C0C0]">
                    {service.description}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {service.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-[#080808]/70 px-3 py-1 font-sans text-[11px] text-[#C0C0C0]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Additional Services (4 cards) */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {additionalServices.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
            >
              <TiltCard
                maxTilt={6}
                className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#111111]/85 p-6 luxury-border"
              >
                <div className="relative z-10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#C0C0C0]">
                    {ICON_MAP[service.iconName]}
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#F5F5F5]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-xs leading-relaxed text-[#C0C0C0]/85">
                    {service.description}
                  </p>
                </div>

                <div className="relative z-10 mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {service.deliverables.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/5 bg-[#080808]/60 px-2.5 py-0.5 text-[10px] text-[#C0C0C0]/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
