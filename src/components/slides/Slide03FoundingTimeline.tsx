import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Stamp } from '../ui/Primitives';

const STEPS = [
  {
    year: '2022',
    date: 'AUG – DEC 2022',
    title: 'The Founding Bet',
    metric: '3,000 queries/day',
    val: 'Seed',
    body: 'Launched Dec 2022 grounding LLMs in live web retrieval with clickable inline citations — fixing static knowledge cutoffs and opaque hallucinations.',
    extra: 'Co-founders: Aravind Srinivas, Denis Yarats, Johnny Ho & Andy Konwinski.',
  },
  {
    year: '2023',
    date: 'MAR 2023',
    title: 'The "Google Killer" Breakout',
    metric: '~80% word-of-mouth',
    val: '$150M Val',
    body: 'Positioned as an answer engine, Perplexity exploded organically across researchers and engineers without owning a browser or mobile OS.',
    extra: 'Series A set at $150M — starting a 233× valuation climb to Dec 2026.',
  },
  {
    year: '2024',
    date: 'JAN – DEC 2024',
    title: 'Hypergrowth & First Cracks',
    metric: '$34M rev / ~$65M burn',
    val: '$520M → $9B',
    body: 'Four valuation markups in 12 months ($520M → $1B → $3B → $9B) while internal compute costs ($57M) outpaced revenue. Ads launched Nov 2024; Dow Jones sued.',
    extra: 'Negative gross margin on free consumer queries began surfacing.',
  },
  {
    year: '2025',
    date: 'MAY – SEP 2025',
    title: 'Consumer Peak & Last Count',
    metric: '780M queries/mo',
    val: '$14B → $20B',
    body: 'CEO disclosed 780M monthly queries in May 2025 — then stopped reporting totals as session share peaked at 1.7% (Sep ’25) and Cloudflare exposed stealth crawlers.',
    extra: 'Valuation hit $20B in Sep 2025 = 100× ARR ($200M) right before the pivot.',
  },
];

export const Slide03FoundingTimeline: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const active = STEPS[idx];

  return (
    <div className="grid h-full w-full grid-cols-1 lg:grid-cols-12">
      {/* LEFT 5 COLS: Full-bleed Architectural Editorial Photograph */}
      <div className="relative hidden overflow-hidden bg-[#141414] lg:col-span-5 lg:block">
        <motion.img
          src="./images/founding-arch.jpg"
          alt="Minimalist sunlit library atrium representing indexed knowledge"
          initial={{ scale: 1.06, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover grayscale contrast-110"
        />
        {/* Subtle warm tint & oversized vertical typographic overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-transparent to-[#9E1B1E]/25" />
        <div className="absolute left-6 top-6">
          <Stamp tone="crimson">Chapter 01 · Origin</Stamp>
        </div>
        <div className="absolute bottom-7 left-6 right-6 text-[#FAF7F2]">
          <div className="font-script text-3xl text-[#FAF7F2]/90">260,000× scale</div>
          <div className="font-poster text-5xl uppercase leading-[0.9] tracking-wide">
            3K/Day → 780M/Mo
          </div>
          <div className="mt-2 border-t border-[#FAF7F2]/30 pt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FAF7F2]/75">
            Dec 2022 launch through May 2025 last disclosure
          </div>
        </div>
      </div>

      {/* RIGHT 7 COLS: Editorial Paper Timeline */}
      <div className="flex flex-col justify-between bg-[#F4EFE7] px-8 py-6 md:px-12 md:py-7 lg:col-span-7">
        <div>
          <div className="flex items-baseline justify-between gap-2 border-b-2 border-[#141414] pb-3">
            <div>
              <span className="font-script text-3xl font-bold text-[#9E1B1E]">The early bet</span>
              <h2 className="font-poster text-4xl uppercase leading-[0.92] text-[#141414] md:text-[56px]">
                Founding &amp; Breakout
              </h2>
            </div>
            <span className="hidden font-mono text-xs font-bold text-[#525252] sm:inline">
              2022 — 2025
            </span>
          </div>

          {/* Interactive Year Selector Strip */}
          <div className="mt-5 grid grid-cols-4 border border-[#141414]">
            {STEPS.map((s, i) => {
              const isAct = i === idx;
              return (
                <button
                  key={s.year}
                  type="button"
                  onClick={() => setIdx(i)}
                  onMouseEnter={() => setIdx(i)}
                  className={`cursor-pointer border-r border-[#141414] last:border-r-0 px-3 py-3 text-left transition ${
                    isAct ? 'bg-[#9E1B1E] text-[#FAF7F2]' : 'bg-transparent text-[#141414] hover:bg-[#E7DFD2]'
                  }`}
                >
                  <div className="font-poster text-3xl leading-none md:text-4xl">{s.year}</div>
                  <div className={`mt-1 font-mono text-[9.5px] font-bold uppercase ${isAct ? 'text-[#FAF7F2]/85' : 'text-[#737373]'}`}>
                    {s.val}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Milestone Editorial Article */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active.year}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="mt-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9E1B1E]">
                  {active.date}
                </span>
                <Stamp tone="ink">{active.metric}</Stamp>
              </div>
              <h3 className="mt-2 font-poster text-3xl uppercase leading-tight text-[#141414] md:text-4xl">
                {active.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#262626] md:text-[15px]">
                {active.body}
              </p>
              <div className="mt-4 border-l-4 border-[#9E1B1E] pl-4 font-serif-ed text-sm italic text-[#404040]">
                {active.extra}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Minimal FT-style Valuation Escalation Strip */}
        <div className="mt-6 border-t border-[#141414]/20 pt-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-[#525252]">
            <span>Search-Era Post-Money Valuation</span>
            <span className="text-[#9E1B1E]">Sep ’25: $20B = 100× ARR</span>
          </div>
          <div className="flex h-16 items-end gap-2">
            {[
              { l: "Mar'23", v: '$150M', h: 6 },
              { l: "Jan'24", v: '$520M', h: 10 },
              { l: "Apr'24", v: '$1B', h: 14 },
              { l: "Aug'24", v: '$3B', h: 24 },
              { l: "Dec'24", v: '$9B', h: 48 },
              { l: "May'25", v: '$14B', h: 70 },
              { l: "Jul'25", v: '$18B', h: 88 },
              { l: "Sep'25", v: '$20B', h: 100 },
            ].map((b, i) => (
              <div key={b.l} className="flex flex-1 flex-col items-center gap-1">
                <span className="font-mono text-[9px] font-bold text-[#141414] tabular-nums">{b.v}</span>
                <motion.div
                  className={`w-full ${i >= 6 ? 'bg-[#9E1B1E]' : 'bg-[#141414]'}`}
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(b.h * 0.42, 4)}px` }}
                  transition={{ duration: 0.6, delay: 0.08 + i * 0.05 }}
                />
                <span className="font-mono text-[8.5px] text-[#737373]">{b.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
