import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EditorialHeader, Stamp } from '../ui/Primitives';
import { RISK_MATRIX } from '../../data/reportData';

export const Slide12Outlook: React.FC = () => {
  const [view, setView] = useState<'matrix' | 'verdict'>('matrix');
  const [selectedId, setSelectedId] = useState<string>(RISK_MATRIX[1].id);
  const active = RISK_MATRIX.find((r) => r.id === selectedId) ?? RISK_MATRIX[0];

  return (
    <div className="relative flex h-full flex-col px-8 py-4 md:px-12 md:py-5">
      {/* Accent dual stripe along top */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 grid h-2 grid-cols-2">
        <div className="bg-[#9E1B1E]" />
        <div className="bg-[#0B4F4A]" />
      </div>

      <EditorialHeader
        scriptKicker="2027–2028 Outlook"
        headline="Before The IPO"
        subtitle="Five critical risks between a $35B private turnaround and a planned 2028 public listing (Q1 2027 possible)."
        accent="cream"
        rightSlot={
          <div className="flex border border-[#FAF7F2]/50">
            <button
              type="button"
              onClick={() => setView('matrix')}
              className={`cursor-pointer px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                view === 'matrix' ? 'bg-[#FAF7F2] text-[#141414]' : 'text-[#FAF7F2] hover:bg-[#FAF7F2]/15'
              }`}
            >
              2×2 Risk Plot
            </button>
            <button
              type="button"
              onClick={() => setView('verdict')}
              className={`cursor-pointer border-l border-[#FAF7F2]/50 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                view === 'verdict' ? 'bg-[#FAF7F2] text-[#141414]' : 'text-[#FAF7F2] hover:bg-[#FAF7F2]/15'
              }`}
            >
              Bull vs. Bear
            </button>
          </div>
        }
      />

      <AnimatePresence mode="wait">
        {view === 'matrix' ? (
          <motion.div
            key="ink-matrix"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="grid min-h-0 flex-1 grid-cols-1 gap-6 lg:grid-cols-12"
          >
            {/* LEFT 7: Crisp Cream Editorial Risk Plot */}
            <div className="flex flex-col border-2 border-[#FAF7F2] bg-[#F4EFE7] p-4 text-[#141414] lg:col-span-7">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] font-bold uppercase">
                <span>Likelihood vs. Financial Impact — Click Any Node</span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 text-[#9E1B1E]">
                    <span className="h-2.5 w-2.5 bg-[#9E1B1E]" /> Critical
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#141414]">
                    <span className="h-2.5 w-2.5 bg-[#141414]" /> High
                  </span>
                </div>
              </div>

              <div className="relative flex-1 min-h-[260px] border border-[#141414]/40 bg-[#FAF7F2]">
                <div className="pointer-events-none absolute right-0 top-0 h-1/2 w-1/2 bg-[#9E1B1E]/[0.08]" />
                <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-[#141414]/35" />
                <div className="pointer-events-none absolute inset-y-0 left-1/2 w-[1px] bg-[#141414]/35" />

                <div className="pointer-events-none absolute left-3 top-2 font-mono text-[9px] font-bold uppercase text-[#525252]">
                  Impact ↑
                </div>
                <div className="pointer-events-none absolute right-3 top-2 font-mono text-[9px] font-bold uppercase text-[#9E1B1E]">
                  Danger Zone
                </div>
                <div className="pointer-events-none absolute bottom-2 right-3 font-mono text-[9px] font-bold uppercase text-[#525252]">
                  Likelihood →
                </div>

                {RISK_MATRIX.map((r) => {
                  const sel = r.id === selectedId;
                  const crit = r.severity === 'Critical';
                  return (
                    <motion.button
                      key={r.id}
                      type="button"
                      onClick={() => setSelectedId(r.id)}
                      onMouseEnter={() => setSelectedId(r.id)}
                      style={{ left: `${8 + r.likelihood * 0.8}%`, bottom: `${8 + r.impact * 0.8}%` }}
                      className="absolute -translate-x-1/2 translate-y-1/2 cursor-pointer"
                      whileHover={{ scale: 1.08 }}
                    >
                      <div
                        className={`whitespace-nowrap border-2 px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition ${
                          sel
                            ? 'border-[#141414] bg-[#9E1B1E] text-[#FAF7F2] shadow-[4px_4px_0_#141414]'
                            : crit
                            ? 'border-[#9E1B1E] bg-[#FAF7F2] text-[#9E1B1E] hover:bg-[#9E1B1E] hover:text-white'
                            : 'border-[#141414] bg-[#FAF7F2] text-[#141414] hover:bg-[#141414] hover:text-white'
                        }`}
                      >
                        {r.shortTitle}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT 5: Selected Risk Brief */}
            <div className="flex flex-col justify-between border-l-4 border-[#9E1B1E] bg-[#1C1B19] p-6 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Stamp tone={active.severity === 'Critical' ? 'crimson' : 'cream'}>
                      {active.severity} Risk
                    </Stamp>
                    <span className="font-mono text-[10px] text-[#A1A1AA]">
                      I:{active.impact} · L:{active.likelihood}
                    </span>
                  </div>

                  <h3 className="mt-3 font-poster text-4xl uppercase leading-[0.95] text-[#FAF7F2]">
                    {active.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#E4E4E7]">{active.summary}</p>

                  <div className="mt-4 border-t border-[#FAF7F2]/20 pt-3">
                    <div className="font-mono text-[9.5px] font-bold uppercase text-[#FDA4AF]">
                      Key Evidence
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#D4D4D8]">{active.evidence}</p>
                  </div>

                  <div className="mt-3 border-l-2 border-[#2DD4BF] pl-3">
                    <div className="font-mono text-[9.5px] font-bold uppercase text-[#5EEAD4]">
                      Watch Into 2028
                    </div>
                    <p className="mt-0.5 text-xs text-[#FAF7F2]">{active.mitigationWatch}</p>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#FAF7F2]/15 pt-3">
                {RISK_MATRIX.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedId(r.id)}
                    className={`cursor-pointer border px-2 py-0.5 font-mono text-[9.5px] uppercase transition ${
                      r.id === selectedId
                        ? 'border-[#FAF7F2] bg-[#FAF7F2] text-[#141414] font-bold'
                        : 'border-[#FAF7F2]/25 text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    {r.shortTitle}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="ink-verdict"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="grid min-h-0 flex-1 grid-cols-1 gap-6 lg:grid-cols-2"
          >
            {/* BULL */}
            <div className="flex flex-col justify-between bg-[#0B4F4A] p-7 text-[#FAF7F2]">
              <div>
                <div className="flex items-baseline justify-between border-b border-[#FAF7F2]/30 pb-2">
                  <span className="font-script text-3xl font-bold">The</span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#5EEAD4]">
                    Reinvention Wins
                  </span>
                </div>
                <h3 className="mt-1 font-poster text-5xl uppercase leading-none">Bull Case</h3>
                <div className="mt-5 divide-y divide-[#FAF7F2]/20 text-sm">
                  {[
                    'Killed ads & shipped Computer in a decisive 3–4 month sprint.',
                    'Usage-based enterprise agents scale ARR 4.5× YoY while cutting burn 47%.',
                    'Multi-model neutrality (19 models) + AWS/Azure/Nvidia reduces single-lab lock-in.',
                    'Multiple compressed 100× → 35× ARR; 52 of F100 creates FDE expansion wedge.',
                  ].map((pt, i) => (
                    <div key={pt} className="flex gap-3 py-3">
                      <span className="font-mono text-xs font-bold text-[#5EEAD4]">0{i + 1}</span>
                      <span className="text-xs leading-relaxed text-[#FAF7F2]/95 md:text-[13px]">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* BEAR */}
            <div className="flex flex-col justify-between bg-[#9E1B1E] p-7 text-[#FAF7F2]">
              <div>
                <div className="flex items-baseline justify-between border-b border-[#FAF7F2]/30 pb-2">
                  <span className="font-script text-3xl font-bold">The</span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FECACA]">
                    Structural Headwinds
                  </span>
                </div>
                <h3 className="mt-1 font-poster text-5xl uppercase leading-none">Bear Case</h3>
                <div className="mt-5 divide-y divide-[#FAF7F2]/20 text-sm">
                  {[
                    'Dec 2026 metrics are unaudited; round size & Nvidia equity stake undisclosed.',
                    'Anthropic ($81B run rate, $1.5T+ IPO) & OpenAI dominate enterprise distribution.',
                    '10K+ GPU Frontier Lab could re-inflate burn while Opus runs 60–70% of agent tokens.',
                    '2027 litigation cliff (Dow Jones, Reddit, Amazon, NYT, CNN) + CISO security hurdles.',
                  ].map((pt, i) => (
                    <div key={pt} className="flex gap-3 py-3">
                      <span className="font-mono text-xs font-bold text-[#FECACA]">0{i + 1}</span>
                      <span className="text-xs leading-relaxed text-[#FAF7F2]/95 md:text-[13px]">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Executive Verdict Ribbon */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#FAF7F2]/35 pt-3 lg:flex-nowrap">
        <div className="text-xs text-[#FAF7F2]/90 md:text-[13px]">
          <span className="mr-2 font-script text-xl font-bold text-[#2DD4BF]">Verdict —</span>
          <strong>Consumer search failed. Enterprise agents saved the company.</strong> Next test: turning unaudited momentum into GAAP profit through the 2027 litigation cliff.
        </div>
        <span className="shrink-0 border border-[#FAF7F2] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FAF7F2]">
          IPO Window: 2028 (Q1 ’27 Possible)
        </span>
      </div>
    </div>
  );
};
