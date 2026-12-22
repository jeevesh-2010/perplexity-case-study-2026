import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EditorialHeader, CaveatTooltip, Stamp } from '../ui/Primitives';
import {
  ATTRITION_BENCHMARK,
  CITATION_ERRORS,
  SECURITY_EXPLOITS,
} from '../../data/reportData';

export const Slide08OperationalCracks: React.FC = () => {
  const [tab, setTab] = useState<'benchmarks' | 'exploits' | 'pr'>('benchmarks');
  const [activeEx, setActiveEx] = useState(0);

  return (
    <div className="flex h-full flex-col px-8 py-4 md:px-12 md:py-5">
      <EditorialHeader
        scriptKicker="Failure #5"
        headline="Operational Cracks"
        subtitle="Internal talent churn, citation error limits, and browser prompt-injection exploits eroded institutional trust."
        accent="crimson"
        rightSlot={
          <div className="flex border border-[#141414]">
            {(
              [
                { id: 'benchmarks', label: 'Benchmarks' },
                { id: 'exploits', label: 'Exploits (6)' },
                { id: 'pr', label: 'PR & Exits' },
              ] as const
            ).map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`cursor-pointer px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                  i > 0 ? 'border-l border-[#141414]' : ''
                } ${
                  tab === t.id ? 'bg-[#9E1B1E] text-[#FAF7F2]' : 'text-[#141414] hover:bg-[#E7DFD2]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        }
      />

      <AnimatePresence mode="wait">
        {tab === 'benchmarks' && (
          <motion.div
            key="op-bench"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="grid flex-1 grid-cols-1 gap-8 lg:grid-cols-2"
          >
            {/* LEFT: Attrition Poster Number + Bars */}
            <div className="flex flex-col justify-between border-b-2 border-[#141414] pb-4 lg:border-b-0 lg:border-r-2 lg:pb-0 lg:pr-8">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#9E1B1E]">
                      Monthly Staff Attrition · Dec ’25 – Nov ’26
                    </div>
                    <div className="font-poster text-[88px] leading-[0.84] text-[#9E1B1E] md:text-[108px]">
                      5.0%
                    </div>
                    <div className="text-xs font-bold text-[#141414]">
                      #1 highest of 57 tracked AI firms (614 departures)
                    </div>
                  </div>
                  <CaveatTooltip
                    label="Source"
                    title="FourWeekMBA Public Data"
                    body="Tracked public profiles (not company filings). Specter estimates ~1,450 staff vs FourWeekMBA's 1,049 (Dec 2026). Public profiles don't separate layoffs from resignations."
                  />
                </div>

                <div className="mt-5 space-y-3.5">
                  {ATTRITION_BENCHMARK.map((b, i) => (
                    <div key={b.firm}>
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-[#141414]">{b.firm}</span>
                        <span className="font-mono tabular-nums">{b.rate.toFixed(b.rate === 1.01 ? 2 : 1)}%</span>
                      </div>
                      <div className="mt-1 h-4 w-full bg-[#141414]/10">
                        <motion.div
                          className={`h-full ${b.highlight ? 'bg-[#9E1B1E]' : 'bg-[#737373]'}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${(b.rate / 5.4) * 100}%` }}
                          transition={{ duration: 0.7, delay: 0.08 + i * 0.08 }}
                        />
                      </div>
                      <div className="mt-0.5 font-mono text-[9.5px] text-[#525252]">{b.note}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 border-t-2 border-[#141414] pt-3">
                <div className="pr-4 border-r border-[#141414]/20">
                  <div className="font-mono text-[9.5px] font-bold uppercase text-[#9E1B1E]">Winter Exit Spike</div>
                  <div className="text-xs font-bold text-[#141414]">494 exits in 3 mos → 4 in Nov ’26</div>
                </div>
                <div className="pl-4">
                  <div className="font-mono text-[9.5px] font-bold uppercase text-[#0B4F4A]">Role Mix Shift</div>
                  <div className="text-xs font-bold text-[#141414]">Tech 23.7→33.8% · Sales 0.4→2.7%</div>
                </div>
              </div>
            </div>

            {/* RIGHT: Citation Error Poster Number + Bars */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#141414]">
                  Citation Error Rate · CJR / Tow Center (200 News Prompts)
                </div>
                <div className="font-poster text-[88px] leading-[0.84] text-[#141414] md:text-[108px]">
                  37%
                </div>
                <div className="text-xs font-bold text-[#404040]">
                  Lowest of 8 tested AI search tools — yet &gt;1 in 3 answers wrong
                </div>

                <div className="mt-5 space-y-3.5">
                  {CITATION_ERRORS.map((c, i) => (
                    <div key={c.engine}>
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-[#141414]">{c.engine}</span>
                        <span className="font-mono tabular-nums">{c.wrongCount} · {c.errorRate}%</span>
                      </div>
                      <div className="mt-1 h-4 w-full bg-[#141414]/10">
                        <motion.div
                          className={`h-full ${c.highlight ? 'bg-[#9E1B1E]' : 'bg-[#A8A29E]'}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${c.errorRate}%` }}
                          transition={{ duration: 0.7, delay: 0.08 + i * 0.08 }}
                        />
                      </div>
                      <div className="mt-0.5 font-mono text-[9.5px] text-[#525252]">{c.note}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 border-t-2 border-[#141414] pt-3">
                <div className="pr-4 border-r border-[#141414]/20">
                  <div className="font-mono text-[9.5px] font-bold uppercase text-[#525252]">Prerender (Dec 1, ’26)</div>
                  <div className="text-xs font-bold text-[#141414]">50% refetched &gt;90d (vs 12d Googlebot)</div>
                </div>
                <div className="pl-4">
                  <div className="font-mono text-[9.5px] font-bold uppercase text-[#9E1B1E]">TU Berlin (Dec 5, ’26)</div>
                  <div className="text-xs font-bold text-[#141414]">Pre-pub blocks: 37.6% → 0.1% Sonar</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {tab === 'exploits' && (
          <motion.div
            key="op-exploits"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="grid flex-1 grid-cols-1 gap-6 lg:grid-cols-12"
          >
            <div className="divide-y divide-[#141414]/20 border-y-2 border-[#141414] lg:col-span-7">
              {SECURITY_EXPLOITS.map((ex, i) => {
                const act = i === activeEx;
                return (
                  <button
                    key={ex.name}
                    type="button"
                    onClick={() => setActiveEx(i)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 px-3 py-3 text-left transition ${
                      act ? 'bg-[#9E1B1E] text-[#FAF7F2]' : 'text-[#141414] hover:bg-[#EAE2D6]'
                    }`}
                  >
                    <div>
                      <div className={`font-mono text-[9.5px] font-bold uppercase ${act ? 'text-[#FAF7F2]/80' : 'text-[#9E1B1E]'}`}>
                        {ex.date} · {ex.researcher}
                      </div>
                      <div className="font-poster text-xl uppercase leading-tight">{ex.name}</div>
                    </div>
                    <span className={`border px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase ${act ? 'border-[#FAF7F2]' : 'border-[#141414]'}`}>
                      {ex.severity}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col justify-between border-2 border-[#141414] bg-[#FAF7F2] p-6 shadow-[8px_8px_0_#141414] lg:col-span-5">
              <div>
                <Stamp tone="crimson">{SECURITY_EXPLOITS[activeEx].date}</Stamp>
                <h3 className="mt-3 font-poster text-4xl uppercase leading-[0.95] text-[#141414]">
                  {SECURITY_EXPLOITS[activeEx].name}
                </h3>
                <div className="mt-1 font-mono text-[11px] font-bold text-[#9E1B1E]">
                  Disclosed by {SECURITY_EXPLOITS[activeEx].researcher}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#262626]">
                  {SECURITY_EXPLOITS[activeEx].summary}
                </p>
                <div className="mt-4 border-l-4 border-[#9E1B1E] bg-[#F4EFE7] p-3 text-xs font-medium text-[#141414]">
                  <strong className="uppercase font-mono text-[9.5px] text-[#9E1B1E] block mb-1">Outcome</strong>
                  {SECURITY_EXPLOITS[activeEx].outcome}
                </div>
              </div>
              <div className="mt-4 border-t border-[#141414]/20 pt-2.5 font-mono text-[10px] text-[#525252]">
                Root cause: no hard boundary between untrusted web text &amp; authenticated browser sessions.
              </div>
            </div>
          </motion.div>
        )}

        {tab === 'pr' && (
          <motion.div
            key="op-pr"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="grid flex-1 grid-cols-1 divide-y-2 border-y-2 border-[#141414] md:grid-cols-2 md:divide-x md:divide-y-0"
          >
            {[
              { date: 'JAN 2025', title: 'TikTok U.S. Bid', body: '11th-hour unsolicited bid to merge with TikTok’s U.S. ops fueled perceptions of headline-chasing.' },
              { date: 'JUN 2025', title: 'Apple M&A Talks', body: 'Bloomberg reported internal Apple executive talks about acquiring Perplexity; no deal materialized.' },
              { date: 'AUG 2025', title: '$34.5B Chrome Bid', body: 'Unsolicited all-cash bid for Chrome — nearly 2× Perplexity’s own $18B valuation. Google ignored it.' },
              { date: '2025–2026', title: 'Exits & Layoff Remarks', body: 'Co-founder Andy Konwinski stepped away (Laude Ventures $150M / Institute $100M). Mar 2026 All-In "glorious future" remarks sparked backlash amid Oracle & Amazon layoffs.' },
            ].map((item, i) => (
              <div key={item.title} className={`flex flex-col justify-between p-6 ${i < 2 ? 'md:border-b-2 md:border-[#141414]' : ''}`}>
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#9E1B1E]">
                    {item.date}
                  </span>
                  <h4 className="mt-2 font-poster text-4xl uppercase leading-none text-[#141414]">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#404040]">{item.body}</p>
                </div>
                <div className="mt-4 h-1 w-16 bg-[#9E1B1E]" />
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
