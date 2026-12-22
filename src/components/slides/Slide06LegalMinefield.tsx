import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EditorialHeader, Stamp } from '../ui/Primitives';
import { LEGAL_CASES, type LegalGroup } from '../../data/reportData';

const GROUPS: LegalGroup[] = ['All', 'Media', 'Data & Commerce', 'Infra & Privacy'];

export const Slide06LegalMinefield: React.FC = () => {
  const [group, setGroup] = useState<LegalGroup>('All');
  const [selectedName, setSelectedName] = useState<string>(LEGAL_CASES[4].plaintiff);

  const filtered = useMemo(
    () => (group === 'All' ? LEGAL_CASES : LEGAL_CASES.filter((c) => c.group === group)),
    [group]
  );

  const activeCase = filtered.find((c) => c.plaintiff === selectedName) ?? filtered[0] ?? LEGAL_CASES[0];

  return (
    <div className="relative flex h-full flex-col px-8 py-4 md:px-12 md:py-5">
      {/* Subtle diagonal hazard stripe accent along top */}
      <div className="stripe-crimson absolute left-0 right-0 top-0 h-2" />

      <EditorialHeader
        scriptKicker="Failure #3"
        headline="The Legal Minefield"
        subtitle='“Fetch first, argue fair use later” united publishers, data platforms, and web infrastructure against Perplexity.'
        accent="crimson"
        rightSlot={
          <div className="flex flex-wrap border border-[#141414]">
            {GROUPS.map((g, i) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`cursor-pointer px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                  i > 0 ? 'border-l border-[#141414]' : ''
                } ${
                  group === g ? 'bg-[#9E1B1E] text-[#FAF7F2]' : 'text-[#141414] hover:bg-[#E7DFD2]'
                }`}
              >
                {g === 'All' ? `All (${LEGAL_CASES.length})` : g}
              </button>
            ))}
          </div>
        }
      />

      {/* Broadsheet Flashpoint Stat Strip */}
      <div className="mb-3 grid grid-cols-1 divide-y border-y-2 border-[#141414] md:grid-cols-3 md:divide-x md:divide-y-0">
        <div className="flex items-baseline justify-between gap-3 py-2 md:pr-5">
          <div>
            <div className="font-mono text-[9.5px] font-bold uppercase text-[#9E1B1E]">Cloudflare Exposure</div>
            <div className="text-xs font-bold text-[#141414]">Spoofed Chrome-on-macOS crawlers</div>
          </div>
          <span className="font-poster text-3xl text-[#9E1B1E] tabular-nums">3–6M/d</span>
        </div>
        <div className="flex items-baseline justify-between gap-3 py-2 md:px-5">
          <div>
            <div className="font-mono text-[9.5px] font-bold uppercase text-[#141414]">Reddit Citation Share</div>
            <div className="text-xs font-bold text-[#141414]">DMCA §1201(a) claims survived</div>
          </div>
          <span className="font-poster text-3xl text-[#141414] tabular-nums">46.7%</span>
        </div>
        <div className="flex items-baseline justify-between gap-3 py-2 md:pl-5">
          <div>
            <div className="font-mono text-[9.5px] font-bold uppercase text-[#525252]">Comet Plus Revenue Pool</div>
            <div className="text-xs font-bold text-[#141414]">CNN still sued 8 mos later</div>
          </div>
          <span className="font-poster text-3xl text-[#525252] tabular-nums">$42.5M</span>
        </div>
      </div>

      {/* Main Broadsheet Ledger + Side Legal Brief */}
      <div className="grid min-h-0 flex-1 grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="ed-scroll flex min-h-0 flex-col overflow-y-auto lg:col-span-8">
          <div className="divide-y divide-[#141414]/15 border-b border-[#141414]/30">
            {filtered.map((c) => {
              const sel = activeCase.plaintiff === c.plaintiff;
              return (
                <button
                  key={c.plaintiff}
                  type="button"
                  onClick={() => setSelectedName(c.plaintiff)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2 text-left transition ${
                    sel
                      ? 'bg-[#141414] text-[#FAF7F2]'
                      : 'text-[#141414] hover:bg-[#EAE2D6]'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-xs font-bold">{c.plaintiff}</span>
                      <span className={`font-mono text-[9.5px] ${sel ? 'text-[#FAF7F2]/65' : 'text-[#737373]'}`}>
                        {c.date}
                      </span>
                    </div>
                    <p className={`truncate text-[11px] ${sel ? 'text-[#FAF7F2]/80' : 'text-[#525252]'}`}>
                      {c.allegation}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <span
                      className={`inline-block border px-2 py-0.5 font-mono text-[9.5px] font-bold uppercase ${
                        sel
                          ? 'border-[#FAF7F2]/50 text-[#FAF7F2]'
                          : c.severity === 'Critical'
                          ? 'border-[#9E1B1E] bg-[#9E1B1E] text-white'
                          : 'border-[#141414]/40 text-[#141414]'
                      }`}
                    >
                      {c.severity === 'Resolved/Blocked' ? 'Blocked' : c.severity}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Side Editorial Case Dossier */}
        <div className="flex flex-col justify-between border-2 border-[#141414] bg-[#FAF7F2] p-5 shadow-[6px_6px_0_#9E1B1E] lg:col-span-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCase.plaintiff}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
            >
              <div className="flex items-center justify-between gap-2">
                <Stamp tone={activeCase.severity === 'Critical' ? 'crimson' : 'ink'}>
                  {activeCase.group}
                </Stamp>
                <span className="font-mono text-[10px] font-bold text-[#525252]">{activeCase.date}</span>
              </div>

              <h3 className="mt-3 font-poster text-3xl uppercase leading-[0.96] text-[#141414]">
                {activeCase.plaintiff}
              </h3>

              <div className="mt-3 border-t border-[#141414]/20 pt-2.5">
                <div className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#9E1B1E]">
                  Core Allegation
                </div>
                <p className="mt-1 text-xs font-medium leading-relaxed text-[#262626]">
                  {activeCase.allegation}
                </p>
              </div>

              <div className="mt-3 border-l-4 border-[#9E1B1E] bg-[#F4EFE7] px-3 py-2">
                <div className="font-mono text-[9.5px] font-bold uppercase text-[#9E1B1E]">
                  Status · Dec 2026
                </div>
                <p className="mt-0.5 text-xs font-bold text-[#141414]">{activeCase.status}</p>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#404040]">{activeCase.detail}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex items-center justify-between border-t border-[#141414]/20 pt-2.5 font-mono text-[10px] text-[#525252]">
            <span>Citation #{activeCase.cite}</span>
            <span className="font-bold text-[#9E1B1E]">2027 Contingent Risk</span>
          </div>
        </div>
      </div>
    </div>
  );
};
