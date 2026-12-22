import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ArrowLeft, ArrowRight, ArrowUp, ArrowDown, MousePointer2 } from 'lucide-react';
import { SECTIONS, SLIDE_TITLES } from '../data/reportData';
import { SourcesDrawer } from './SourcesDrawer';

export type SlideTheme = 'crimson' | 'paper' | 'teal' | 'ink';

const SLIDE_THEMES: SlideTheme[] = [
  'crimson', // 01 Cover Poster
  'paper',   // 02 Exec Summary (split 50/50 handled inside)
  'paper',   // 03 Founding Bet
  'paper',   // 04 Distribution Dual Charts
  'crimson', // 05 Death of Ads Poster
  'paper',   // 06 Legal Broadsheet
  'paper',   // 07 Amazon vs Comet Split
  'paper',   // 08 Operational Cracks
  'teal',    // 09 THE PIVOT Chapter Opener
  'paper',   // 10 Current Engine Swiss Grid
  'paper',   // 11 $35B Scorecard WSJ Spread
  'ink',     // 12 2028 IPO Finale
];

interface PresentationShellProps {
  slideIndex: number;
  direction: number;
  transitionAxis: 'x' | 'y';
  children: React.ReactNode;
}

export const PresentationShell: React.FC<PresentationShellProps> = ({
  slideIndex,
  direction,
  transitionAxis,
  children,
}) => {
  const [sourcesOpen, setSourcesOpen] = useState(false);

  const currentSection =
    SECTIONS.find((s) => slideIndex >= s.startSlide && slideIndex <= s.endSlide) ?? SECTIONS[0];

  const theme = SLIDE_THEMES[slideIndex] ?? 'paper';
  const isDark = theme !== 'paper';

  const themeClass =
    theme === 'crimson'
      ? 'theme-crimson'
      : theme === 'teal'
      ? 'theme-teal'
      : theme === 'ink'
      ? 'theme-ink'
      : 'theme-paper';

  const progressPct = ((slideIndex + 1) / SLIDE_TITLES.length) * 100;
  const enterOffset =
    transitionAxis === 'y'
      ? { y: direction >= 0 ? 44 : -44, x: 0 }
      : { x: direction >= 0 ? 52 : -52, y: 0 };
  const exitOffset =
    transitionAxis === 'y'
      ? { y: direction >= 0 ? -36 : 36, x: 0 }
      : { x: direction >= 0 ? -42 : 42, y: 0 };

  const borderLine = isDark ? 'border-[#FAF7F2]/20' : 'border-[#141414]/15';
  const mutedText = isDark ? 'text-[#FAF7F2]/70' : 'text-[#525252]';
  const strongText = isDark ? 'text-[#FAF7F2]' : 'text-[#141414]';
  const accentColor =
    theme === 'teal'
      ? 'bg-[#2DD4BF]'
      : theme === 'crimson'
      ? 'bg-[#FAF7F2]'
      : currentSection.id === 2
      ? 'bg-[#0B4F4A]'
      : 'bg-[#9E1B1E]';

  return (
    <div
      className={`paper-grain relative flex h-screen w-screen flex-col overflow-hidden transition-colors duration-500 ${themeClass}`}
    >
      {/* Subtle architectural left rail line (inspired by Lagunitas ref #1) */}
      <div
        className={`pointer-events-none fixed bottom-10 left-0 top-12 z-20 hidden w-[1px] sm:block ${
          isDark ? 'bg-[#FAF7F2]/15' : 'bg-[#141414]/12'
        }`}
        style={{ left: '24px' }}
      />

      {/* TOP EDITORIAL MASTHEAD — Section pills are strictly READ-ONLY */}
      <header className={`relative z-30 flex h-12 shrink-0 items-center justify-between border-b px-6 md:px-9 ${borderLine}`}>
        <div className="pointer-events-none flex items-center gap-3">
          <span className={`font-poster text-base uppercase tracking-wider ${strongText}`}>
            Perplexity
          </span>
          <span className={`h-3 w-[1px] ${isDark ? 'bg-[#FAF7F2]/30' : 'bg-[#141414]/25'}`} />
          <span className={`font-mono text-[10px] uppercase tracking-[0.16em] ${mutedText}`}>
            2026 Strategic Case Study
          </span>
        </div>

        {/* Read-only Section Index */}
        <div className="pointer-events-none hidden items-center gap-4 lg:flex" aria-hidden="true">
          {SECTIONS.map((sec) => {
            const active = sec.id === currentSection.id;
            return (
              <div
                key={sec.id}
                className={`flex items-center gap-1.5 pb-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-all ${
                  active
                    ? isDark
                      ? 'border-b-2 border-[#FAF7F2] text-[#FAF7F2]'
                      : sec.id === 2
                      ? 'border-b-2 border-[#0B4F4A] text-[#0B4F4A]'
                      : 'border-b-2 border-[#9E1B1E] text-[#9E1B1E]'
                    : isDark
                    ? 'text-[#FAF7F2]/40'
                    : 'text-[#141414]/35'
                }`}
              >
                <span>0{sec.id + 1}</span>
                <span>{sec.shortTitle}</span>
              </div>
            );
          })}
        </div>

        {/* Right: Sources cursor trigger + Slide counter */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setSourcesOpen(true)}
            className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition ${
              isDark
                ? 'border-[#FAF7F2]/45 text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#141414]'
                : 'border-[#141414] bg-[#9E1B1E] text-[#FAF7F2] border-[#9E1B1E] hover:bg-[#141414] hover:border-[#141414]'
            }`}
          >
            <BookOpen className="h-3 w-3" />
            Sources (85)
          </button>
          <div className={`pointer-events-none font-mono text-xs font-bold tabular-nums ${strongText}`}>
            {String(slideIndex + 1).padStart(2, '0')}
            <span className={`mx-1 ${mutedText}`}>/</span>
            <span className={mutedText}>{String(SLIDE_TITLES.length).padStart(2, '0')}</span>
          </div>
        </div>
      </header>

      {/* SLIDE STAGE */}
      <main className="relative z-10 flex-1 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.section
            key={slideIndex}
            initial={{ opacity: 0, ...enterOffset }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, ...exitOffset }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`flex h-full w-full flex-col overflow-y-auto overflow-x-hidden lg:overflow-hidden ${
              isDark ? 'ed-scroll-light' : 'ed-scroll'
            }`}
          >
            <div className="mx-auto flex h-full w-full flex-1 flex-col">
              {children}
            </div>
          </motion.section>
        </AnimatePresence>
      </main>

      {/* BOTTOM EDITORIAL FOOTER — Strictly Read-Only */}
      <footer className={`pointer-events-none relative z-30 flex h-10 shrink-0 items-center justify-between border-t px-6 md:px-9 ${borderLine}`}>
        {/* Sharp solid progress hairline */}
        <div className="absolute left-0 right-0 top-[-2px] h-[3px] bg-transparent">
          <motion.div
            className={`h-full ${accentColor}`}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <div className="flex items-center gap-3 truncate">
          <span className={`font-mono text-[10px] font-bold uppercase tracking-[0.16em] ${isDark ? 'text-[#FAF7F2]' : currentSection.id === 2 ? 'text-[#0B4F4A]' : 'text-[#9E1B1E]'}`}>
            {currentSection.title}
          </span>
          <span className={`hidden text-xs font-medium sm:inline ${mutedText}`}>
            — {SLIDE_TITLES[slideIndex]}
          </span>
        </div>

        <div className={`flex items-center gap-3 font-mono text-[10px] ${mutedText}`}>
          <span className="inline-flex items-center gap-1">
            <kbd className={`inline-flex h-4 w-4 items-center justify-center border ${isDark ? 'border-[#FAF7F2]/35' : 'border-[#141414]/35'}`}>
              <ArrowLeft className="h-2.5 w-2.5" />
            </kbd>
            <kbd className={`inline-flex h-4 w-4 items-center justify-center border ${isDark ? 'border-[#FAF7F2]/35' : 'border-[#141414]/35'}`}>
              <ArrowRight className="h-2.5 w-2.5" />
            </kbd>
            <span className="ml-0.5 uppercase">Slides</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <kbd className={`inline-flex h-4 w-4 items-center justify-center border ${isDark ? 'border-[#FAF7F2]/35' : 'border-[#141414]/35'}`}>
              <ArrowUp className="h-2.5 w-2.5" />
            </kbd>
            <kbd className={`inline-flex h-4 w-4 items-center justify-center border ${isDark ? 'border-[#FAF7F2]/35' : 'border-[#141414]/35'}`}>
              <ArrowDown className="h-2.5 w-2.5" />
            </kbd>
            <span className="ml-0.5 uppercase">Sections</span>
          </span>
          <span className={`hidden items-center gap-1 border-l pl-3 uppercase sm:inline-flex ${isDark ? 'border-[#FAF7F2]/25 text-[#FAF7F2]' : 'border-[#141414]/20 text-[#141414]'}`}>
            <MousePointer2 className="h-3 w-3" /> Cursor Interact
          </span>
        </div>
      </footer>

      <SourcesDrawer open={sourcesOpen} onClose={() => setSourcesOpen(false)} />
    </div>
  );
};
