import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EditorialHeader, CaveatTooltip, AnimatedNumber } from '../ui/Primitives';
import { VALUATION_ROUNDS } from '../../data/reportData';

export const Slide11Scorecard: React.FC = () => {
  const [scale, setScale] = useState<'linear' | 'log'>('linear');
  const [hovered, setHovered] = useState<number | null>(null);

  const W = 820;
  const H = 240;
  const padL = 52;
  const padR = 24;
  const padT = 56;
  const padB = 34;
  const slot = (W - padL - padR) / VALUATION_ROUNDS.length;

  const heightFor = (val: number) => {
    const usable = H - padT - padB;
    if (scale === 'log') {
      const minLog = Math.log10(0.1);
      const maxLog = Math.log10(45);
      return ((Math.log10(val) - minLog) / (maxLog - minLog)) * usable;
    }
    return (val / 40) * usable;
  };

  return (
    <div className="flex h-full flex-col px-8 py-4 md:px-12 md:py-5">
      <EditorialHeader
        scriptKicker="December 2026"
        headline="Valuation Scorecard"
        subtitle="233× valuation climb since Series A ($150M → $35B), yet revenue grew faster — compressing multiples from 100× to 35× ARR."
        accent="teal"
        rightSlot={
          <CaveatTooltip
            label="Unaudited"
            title="Dec 2026 Disclosure Gaps"
            body="Dec 2026 round size and Nvidia's exact equity stake were not disclosed. ARR, burn, margin, and F100 traction are company-reported and unaudited."
          />
        }
      />

      {/* Giant Poster Metric Strip (zero card boxes!) */}
      <div className="mb-4 grid grid-cols-2 divide-y border-y-2 border-[#141414] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
        {[
          { label: 'Post-Money Val', val: <AnimatedNumber value={35} prefix="$" suffix="B" />, note: '+75% vs Sep ’25', color: 'text-[#0B4F4A]' },
          { label: 'Annual Run Rate', val: <AnimatedNumber value={1.0} decimals={1} prefix="$" suffix="B+" />, note: '4.5× YoY (unaudited)', color: 'text-[#141414]' },
          { label: 'Burn / Margin', val: <AnimatedNumber value={47} prefix="-" suffix="%" />, note: '+19 pts → ~56% margin', color: 'text-[#9E1B1E]' },
          { label: 'Fortune 100', val: '52/100', note: '>50% usage-based rev', color: 'text-[#0B4F4A]' },
        ].map((k, i) => (
          <div key={k.label} className={`py-2.5 ${i > 0 ? 'lg:pl-6' : ''} ${i < 3 ? 'lg:pr-6' : ''}`}>
            <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#525252]">{k.label}</div>
            <div className={`font-poster text-5xl leading-[0.9] tabular-nums md:text-[56px] ${k.color}`}>{k.val}</div>
            <div className="font-mono text-[10px] text-[#525252]">{k.note}</div>
          </div>
        ))}
      </div>

      {/* Main Hairline Valuation Bar Chart */}
      <div className="flex flex-1 flex-col min-h-[210px]">
        <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#141414]">
              Priced Funding Rounds (Mar 2023 – Dec 2026)
            </span>
            <span className="font-mono text-[10px] font-bold text-[#9E1B1E]">
              100× ARR (Sep ’25) → 35× ARR (Dec ’26)
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 font-mono text-[9.5px] font-bold uppercase sm:flex">
              <span className="inline-flex items-center gap-1 text-[#737373]">
                <span className="h-2.5 w-2.5 bg-[#A8A29E]" /> Search Era
              </span>
              <span className="inline-flex items-center gap-1 text-[#0B4F4A]">
                <span className="h-2.5 w-2.5 bg-[#0B4F4A]" /> Nvidia-Backed
              </span>
            </div>
            <div className="flex border border-[#141414]">
              {(['linear', 'log'] as const).map((m, i) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setScale(m)}
                  className={`cursor-pointer px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase transition ${
                    i > 0 ? 'border-l border-[#141414]' : ''
                  } ${scale === m ? 'bg-[#141414] text-[#FAF7F2]' : 'text-[#141414] hover:bg-[#E7DFD2]'}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="relative flex-1 min-h-[195px]">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" preserveAspectRatio="xMidYMid meet">
            {(scale === 'linear' ? [0, 10, 20, 30, 40] : [0.1, 1, 10, 40]).map((v) => {
              const y = H - padB - (v === 0 ? 0 : heightFor(v));
              return (
                <g key={v}>
                  <line x1={padL} y1={y} x2={W - padR} y2={y} stroke={v === 0 ? '#141414' : 'rgba(20,20,20,0.12)'} strokeWidth={v === 0 ? 1.5 : 1} />
                  <text x={padL - 8} y={y + 3} textAnchor="end" fill="#525252" fontSize="9.5" fontFamily="Space Mono, monospace">
                    {v === 0 ? '$0' : v < 1 ? `$${v * 1000}M` : `$${v}B`}
                  </text>
                </g>
              );
            })}

            {/* Compression arc elevated cleanly above labels */}
            {(() => {
              const x1 = padL + 7 * slot + slot / 2;
              const y1 = H - padB - heightFor(20) - 31;
              const x2 = padL + 8 * slot + slot / 2;
              const y2 = H - padB - heightFor(35) - 31;
              const topY = Math.min(y1, y2) - 18;
              return (
                <g>
                  <motion.path
                    d={`M ${x1} ${y1} Q ${(x1 + x2) / 2 - 14} ${topY}, ${x2} ${y2}`}
                    fill="none"
                    stroke="#9E1B1E"
                    strokeWidth="1.6"
                    strokeDasharray="3 3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: 0.55 }}
                  />
                  <text x={(x1 + x2) / 2 - 10} y={topY - 2} textAnchor="middle" fill="#9E1B1E" fontSize="9.5" fontWeight="700" fontFamily="Space Mono, monospace">
                    100× → 35× ARR
                  </text>
                </g>
              );
            })()}

            {VALUATION_ROUNDS.map((r, i) => {
              const barW = slot * 0.56;
              const x = padL + i * slot + (slot - barW) / 2;
              const h = Math.max(heightFor(r.value), 4);
              const y = H - padB - h;
              const isNvidia = r.era === 'nvidia';
              const isHover = hovered === i;
              return (
                <g
                  key={r.label}
                  className="cursor-pointer"
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <motion.rect
                    x={x}
                    width={barW}
                    fill={isNvidia ? (isHover ? '#9E1B1E' : '#0B4F4A') : isHover ? '#141414' : '#A8A29E'}
                    initial={{ y: H - padB, height: 0 }}
                    animate={{ y, height: h }}
                    transition={{ duration: 0.6, delay: 0.06 + i * 0.05 }}
                  />
                  <text x={x + barW / 2} y={y - 7} textAnchor="middle" fill={isNvidia ? '#0B4F4A' : '#141414'} fontSize="10" fontWeight="700" fontFamily="Space Mono, monospace">
                    {r.display}
                  </text>
                  {r.multiple && (
                    <text x={x + barW / 2} y={y - 19} textAnchor="middle" fill={isNvidia ? '#0B4F4A' : '#9E1B1E'} fontSize="8.5" fontWeight="700" fontFamily="Space Mono, monospace">
                      {r.multiple}
                    </text>
                  )}
                  <text x={x + barW / 2} y={H - 12} textAnchor="middle" fill={isHover ? '#9E1B1E' : '#525252'} fontSize="9.5" fontFamily="Space Mono, monospace">
                    {r.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Bottom Composition Ribbons */}
      <div className="mt-3 grid grid-cols-1 gap-5 border-t-2 border-[#141414] pt-3.5 md:grid-cols-2">
        <div>
          <div className="mb-1 flex justify-between font-mono text-[10px] font-bold uppercase text-[#141414]">
            <span>2026 Revenue Mix</span>
            <span>48% Enterprise · 52% Consumer</span>
          </div>
          <div className="flex h-8 w-full border border-[#141414]">
            <motion.div
              className="flex items-center justify-center bg-[#0B4F4A] font-mono text-[11px] font-bold text-[#FAF7F2]"
              initial={{ width: 0 }}
              animate={{ width: '48%' }}
              transition={{ duration: 0.8 }}
            >
              48% ENTERPRISE
            </motion.div>
            <div className="flex flex-1 items-center justify-center bg-[#E7DFD2] font-mono text-[11px] font-bold text-[#404040]">
              52% OTHER
            </div>
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between font-mono text-[10px] font-bold uppercase text-[#141414]">
            <span>Token Workload (1Q+ YTD)</span>
            <span>74% Agents · 26% Search</span>
          </div>
          <div className="flex h-8 w-full border border-[#141414]">
            <motion.div
              className="flex items-center justify-center bg-[#141414] font-mono text-[11px] font-bold text-[#FAF7F2]"
              initial={{ width: 0 }}
              animate={{ width: '74%' }}
              transition={{ duration: 0.85, delay: 0.08 }}
            >
              74% AGENT TASKS
            </motion.div>
            <div className="flex flex-1 items-center justify-center bg-[#9E1B1E] font-mono text-[11px] font-bold text-[#FAF7F2]">
              26%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
