import React from 'react';
import { Github, Instagram, Linkedin, Mail, RotateCcw } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface FooterProps {
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  return (
    <footer className="border-t border-white/10 bg-[#080808] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row sm:px-10">
        <div className="text-center sm:text-left">
          <p className="font-serif italic text-base text-[#F5F5F5]">
            &ldquo;Designed with Curiosity. Built with Creativity.&rdquo;
          </p>
          <p className="mt-1.5 font-sans text-xs text-[#C0C0C0]/60">
            &copy; 2026 Sidhant Gupta. All Rights Reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onReplayIntro();
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#111111] px-3.5 py-2 font-display text-[11px] uppercase tracking-[0.16em] text-[#C0C0C0] transition-colors hover:border-[#7952A0] hover:text-[#F5F5F5]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#9B72C7]" />
            <span>Replay Intro</span>
          </button>

          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            aria-label="Email Sidhant Gupta"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#C0C0C0] transition-colors hover:border-[#7952A0] hover:text-[#F5F5F5]"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#C0C0C0] transition-colors hover:border-[#7952A0] hover:text-[#F5F5F5]"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#C0C0C0] transition-colors hover:border-[#7952A0] hover:text-[#F5F5F5]"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={SOCIAL_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#C0C0C0] transition-colors hover:border-[#7952A0] hover:text-[#F5F5F5]"
          >
            <Instagram className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
