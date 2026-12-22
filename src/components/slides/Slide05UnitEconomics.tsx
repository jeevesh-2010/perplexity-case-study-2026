import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CaveatTooltip, CropMarks } from '../ui/Primitives';

const AD_STEPS = [
  { date: 'NOV 2024', title: 'U.S. Ads Launch', text: 'Sponsored follow-ups w/ Indeed, Whole Foods, Universal McCann & PMG.' },
  { date: 'APR 2025', title: 'Privacy Backlash', text: 'CEO said browser would track everything online for hyper-personalized ads.' },
  { date: 'LATE 2025', title: 'Program Stalls', text: 'Ads lead Taz Patel quietly departed; phase-out began (Business Insider).' },
  { date: 'FEB 18, 2026', title: 'Ads Terminated', text: '"In the accuracy business — once ads appear, users doubt everything."' },
];

export const Slide05UnitEconomics: React.FC = () => {
  const [activeStep, setActiveStep] = useState(3);

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden px-8 py-5 md:px-12 md:py-6">
      <CropMarks dark />

      {/* Giant subtle background poster word (Lagunitas style) */}
      <div className="pointer-events-none absolute -top-6 left-8 right-8 select-none font-poster text-[18vw] uppercase leading-none text-[#FAF7F2]/[0.07] lg:text-[210px]">
        DEATH OF ADS
      </div>

      {/* Top row */}
      <div className="relative z-10 flex items-end justify-between border-b border-[#FAF7F2]/30 pb-3">
        <div>
          <div className="flex items-baseline gap-3">
            <span className="font-script text-3xl font-bold text-[#FAF7F2]">Failure #2</span>
            <h2 className="font-poster text-4xl uppercase leading-[0.9] text-[#FAF7F2] md:text-[54px]">
              Unit Economics &amp; The Ad Collapse
            </h2>
          </div>
          <p className="mt-1 text-xs text-[#FAF7F2]/80 md:text-sm">
            Every free AI search query demanded live web retrieval + costly LLM calls — making free consumers structurally margin-negative.
          </p>
        </div>
        <CaveatTooltip
          darkSurface
          label="Source"
          title="Internal 2024 P&L"
          body="2024 revenue (~$34M), compute/API/infra costs (~$57M), and annual cash burn (~$65M) are from internal statements obtained by The Information."
        />
      </div>

      {/* Main Asymmetric Magazine Composition */}
      <div className="relative z-10 my-4 grid min-h-0 flex-1 grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* LEFT 5 COLS: Editorial Still-Life Photograph */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="relative w-full max-w-[440px] border-[6px] border-[#FAF7F2] bg-[#9E1B1E] shadow-[12px_12px_0_rgba(20,10,10,0.4)]">
            <img
              src="./images/ads-editorial.jpg"
              alt="Sculptural black megaphone and crumpled newsprint symbolizing the end of search ads"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute -bottom-3 -left-3 bg-[#141414] px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FAF7F2]">
              $1.68 Compute Cost / $1 Revenue
            </div>
          </div>

          {/* India Airtel Promo Cliff mini-strip */}
          <div className="mt-6 grid w-full max-w-[440px] grid-cols-4 border border-[#FAF7F2]/35 bg-[#7B1417]/70 text-center">
            {[
              { l: 'Airtel Pool', v: '360M' },
              { l: 'Drop Post-Jan', v: '>90%' },
              { l: 'Retained MAU', v: '14M' },
              { l: 'India Rev/Mo', v: '$156K' },
            ].map((s, i) => (
              <div key={s.l} className={`px-2 py-2.5 ${i > 0 ? 'border-l border-[#FAF7F2]/25' : ''}`}>
                <div className="font-poster text-2xl leading-none text-[#FAF7F2]">{s.v}</div>
                <div className="mt-0.5 font-mono text-[8.5px] uppercase text-[#FAF7F2]/75">{s.l}</div>
              </div>
            ))}
          </div>
          <div className="mt-1.5 w-full max-w-[440px] font-mono text-[9.5px] text-[#FAF7F2]/75">
            India Airtel promo cliff (expired Jan 16, 2026) → ~$0.011/MAU/mo.
          </div>
        </div>

        {/* RIGHT 7 COLS: Crisp Cream Tear-Sheet P&L + Ad Timeline */}
        <div className="border-2 border-[#141414] bg-[#F4EFE7] p-6 text-[#141414] shadow-[12px_12px_0_#141414] lg:col-span-7">
          <div className="flex items-baseline justify-between border-b-2 border-[#141414] pb-2">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#9E1B1E]">
              Internal 2024 P&amp;L · The Information
            </span>
            <span className="font-mono text-[10px] font-bold text-[#141414]">USD Millions</span>
          </div>

          <div className="mt-4 space-y-4">
            {[
              { label: '2024 Revenue', val: '$34M', w: 52, col: 'bg-[#0B4F4A]', note: 'Early subs + nascent ads' },
              { label: 'Compute, Model APIs & Infra', val: '$57M', w: 88, col: 'bg-[#141414]', note: 'Live web fetch + frontier LLMs' },
              { label: 'Annual Cash Burn', val: '~$65M', w: 100, col: 'bg-[#9E1B1E]', note: 'Structurally margin-negative free tier' },
            ].map((row, i) => (
              <div key={row.label}>
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#141414]">{row.label}</span>
                  <span className="font-poster text-2xl leading-none text-[#141414] tabular-nums">{row.val}</span>
                </div>
                <div className="mt-1 h-4 w-full bg-[#141414]/10">
                  <motion.div
                    className={`h-full ${row.col}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${row.w}%` }}
                    transition={{ duration: 0.75, delay: 0.1 + i * 0.1 }}
                  />
                </div>
                <div className="mt-0.5 font-mono text-[9.5px] text-[#525252]">{row.note}</div>
              </div>
            ))}
          </div>

          {/* Interactive 15-Month Ad Timeline */}
          <div className="mt-5 border-t-2 border-[#141414] pt-4">
            <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#525252]">
              The 15-Month Ad Experiment — Hover/Click Stage
            </div>
            <div className="grid grid-cols-2 gap-0 border border-[#141414] sm:grid-cols-4">
              {AD_STEPS.map((st, idx) => {
                const act = activeStep === idx;
                return (
                  <button
                    key={st.date}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    className={`cursor-pointer border-b border-r border-[#141414] p-2.5 text-left transition sm:border-b-0 last:border-r-0 ${
                      act ? 'bg-[#9E1B1E] text-[#FAF7F2]' : 'bg-transparent text-[#141414] hover:bg-[#E7DFD2]'
                    }`}
                  >
                    <div className={`font-mono text-[9px] font-bold uppercase ${act ? 'text-[#FAF7F2]/85' : 'text-[#9E1B1E]'}`}>
                      {st.date}
                    </div>
                    <div className="mt-0.5 text-[11px] font-bold leading-tight">{st.title}</div>
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 font-serif-ed text-sm italic text-[#262626]">
              {AD_STEPS[activeStep].text}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
