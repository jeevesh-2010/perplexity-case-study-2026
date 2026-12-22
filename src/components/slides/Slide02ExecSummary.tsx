import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AnimatedNumber, CaveatTooltip } from '../ui/Primitives';

const FAILED = [
  { num: '01', label: 'Session Share Halved', metric: '1.7% → 0.9%', desc: '-27% YoY to 669M sessions/mo as Google AI Overviews hit 2.5B+ MAU and ChatGPT reached 1.2B WAU.' },
  { num: '02', label: 'Ads Abandoned', metric: 'Feb 18, 2026', desc: '2024 internal revenue ~$34M vs ~$57M compute/API costs (~$65M burn). Too small for profitable search ads.' },
  { num: '03', label: 'Global Legal Siege', metric: '10+ Actions', desc: 'Dow Jones, NYT, Reddit (DMCA survived), Amazon (iOS CFAA survived), CNN, Britannica, Nikkei/Asahi, Cloudflare.' },
  { num: '04', label: 'Trust & Talent Cracks', metric: '5.0% Churn', desc: '614 exits in 12 mos (#1 of 57 AI firms), 37% CJR citation error rate, Comet browser exploits & uni bans.' },
];

const SURVIVED = [
  { num: '01', label: 'Run Rate Quadrupled', metric: '<$250M → $1B+', desc: 'Reported ARR hit $450M (Mar ’26) and >$1B (mid-Nov ’26) — 4.5× YoY driven by agent credit billing.' },
  { num: '02', label: 'Enterprise Shift', metric: '48% · 52 F100', desc: 'More than 50% of revenue is now usage-based, tying top line directly to autonomous compute volume.' },
  { num: '03', label: 'Agents Dominate Compute', metric: '74% of 1Q+', desc: 'Nearly three-quarters of 1+ quadrillion YTD tokens ran Perplexity Computer & Teammates workflows.' },
  { num: '04', label: 'Margin Lift & Nvidia', metric: '~56% · $35B', desc: 'In-house models save ~$100M/yr (+19 pts margin), burn cut 47%, plus $750M Azure deal & Nvidia round.' },
];

export const Slide02ExecSummary: React.FC = () => {
  const [hoverSide, setHoverSide] = useState<'none' | 'left' | 'right'>('none');

  return (
    <div className="relative grid h-full w-full grid-cols-1 lg:grid-cols-2">
      {/* Top center floating caveat — solid crisp badge above both halves */}
      <div className="pointer-events-auto absolute right-6 top-3 z-40 bg-[#141414] lg:left-1/2 lg:right-auto lg:-translate-x-1/2">
        <CaveatTooltip
          label="Unaudited"
          title="Verification Caveat"
          body="Dec 2026 headline figures ($1B+ ARR, -47% burn, ~56% margin, 52 of F100) are company-reported and unaudited. Active 2027 litigation could compress margins."
          darkSurface
        />
      </div>

      {/* LEFT HALF — WARM ARCHIVAL PAPER: WHAT FAILED */}
      <motion.div
        onMouseEnter={() => setHoverSide('left')}
        onMouseLeave={() => setHoverSide('none')}
        animate={{ opacity: hoverSide === 'right' ? 0.52 : 1 }}
        transition={{ duration: 0.25 }}
        className="relative flex flex-col justify-between bg-[#F4EFE7] px-8 py-6 text-[#141414] md:px-12 md:py-7 border-r-2 border-[#141414]"
      >
        {/* Top corner diagonal crimson stripe */}
        <div className="stripe-crimson absolute left-0 top-0 h-3 w-48" />

        <div>
          <div className="flex items-baseline justify-between gap-2 pt-2">
            <span className="font-script text-3xl font-bold text-[#141414] md:text-4xl">What failed</span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#9E1B1E]">
              2022–2025 Thesis
            </span>
          </div>
          <div className="mt-1 flex items-end gap-4 border-b-2 border-[#141414] pb-3">
            <span className="font-poster text-6xl uppercase leading-[0.88] text-[#9E1B1E] md:text-[78px]">
              1.7%→0.9%
            </span>
            <span className="pb-1 font-mono text-[10px] font-bold uppercase leading-tight text-[#404040]">
              Consumer chatbot
              <br />
              session share
            </span>
          </div>

          <div className="mt-4 divide-y divide-[#141414]/15">
            {FAILED.map((item, i) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + i * 0.06 }}
                className="grid grid-cols-12 gap-3 py-2.5"
              >
                <span className="col-span-1 font-mono text-xs font-bold text-[#9E1B1E]">{item.num}</span>
                <div className="col-span-7">
                  <div className="text-sm font-bold text-[#141414]">{item.label}</div>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#404040]">{item.desc}</p>
                </div>
                <div className="col-span-4 text-right font-mono text-xs font-bold text-[#9E1B1E] tabular-nums">
                  {item.metric}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-[#141414]/20 pt-2.5 font-mono text-[10px] uppercase tracking-wider text-[#525252]">
          <span>Consumer Search Model</span>
          <span className="font-bold text-[#9E1B1E]">Abandoned Feb 2026</span>
        </div>
      </motion.div>

      {/* RIGHT HALF — DEEP INK BLACK: WHAT SURVIVED */}
      <motion.div
        onMouseEnter={() => setHoverSide('right')}
        onMouseLeave={() => setHoverSide('none')}
        animate={{ opacity: hoverSide === 'left' ? 0.52 : 1 }}
        transition={{ duration: 0.25 }}
        className="relative flex flex-col justify-between bg-[#121110] px-8 py-6 text-[#FAF7F2] md:px-12 md:py-7"
      >
        <div className="stripe-teal absolute right-0 top-0 h-3 w-48" />

        <div>
          <div className="flex items-baseline justify-between gap-2 pt-2">
            <span className="font-script text-3xl font-bold text-[#FAF7F2] md:text-4xl">What survived</span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#2DD4BF]">
              2026 Agent Pivot
            </span>
          </div>
          <div className="mt-1 flex items-end gap-4 border-b-2 border-[#FAF7F2]/30 pb-3">
            <span className="font-poster text-6xl uppercase leading-[0.88] text-[#2DD4BF] md:text-[78px]">
              <AnimatedNumber value={1.0} decimals={1} prefix="$" suffix="B+" />
            </span>
            <span className="pb-1 font-mono text-[10px] font-bold uppercase leading-tight text-[#D4D4D8]">
              Reported annual
              <br />
              run rate (4.5× YoY)
            </span>
          </div>

          <div className="mt-4 divide-y divide-[#FAF7F2]/12">
            {SURVIVED.map((item, i) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + i * 0.06 }}
                className="grid grid-cols-12 gap-3 py-2.5"
              >
                <span className="col-span-1 font-mono text-xs font-bold text-[#2DD4BF]">{item.num}</span>
                <div className="col-span-7">
                  <div className="text-sm font-bold text-[#FAF7F2]">{item.label}</div>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#A1A1AA]">{item.desc}</p>
                </div>
                <div className="col-span-4 text-right font-mono text-xs font-bold text-[#2DD4BF] tabular-nums">
                  {item.metric}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-[#FAF7F2]/20 pt-2.5 font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
          <span>Dec 2026 Valuation: <strong className="text-white">$35B</strong></span>
          <span className="font-bold text-[#2DD4BF]">Burn Cut -47%</span>
        </div>
      </motion.div>
    </div>
  );
};
