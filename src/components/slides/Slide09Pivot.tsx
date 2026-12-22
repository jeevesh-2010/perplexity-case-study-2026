import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CropMarks } from '../ui/Primitives';
import { PRODUCT_SUITE } from '../../data/reportData';

export const Slide09Pivot: React.FC = () => {
  const [idx, setIdx] = useState(2); // Perplexity Computer default
  const active = PRODUCT_SUITE[idx];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden px-8 py-4 md:px-12 md:py-5">
      <CropMarks dark />

      {/* Sweeping white editorial ribbon */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 right-0 top-[44%] h-24 w-full opacity-15"
      >
        <path
          d="M 0 110 C 380 15, 760 155, 1140 50 C 1280 15, 1380 65, 1440 40 L 1440 72 C 1380 95, 1280 48, 1140 82 C 760 185, 380 45, 0 142 Z"
          fill="#FAF7F2"
        />
      </svg>

      {/* Top poster lockup */}
      <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-script text-4xl font-bold text-[#FAF7F2] md:text-5xl">
              February 2026
            </span>
            <span className="border border-[#FAF7F2]/50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FAF7F2]">
              ~20 Engineers · 3–4 Mo Freeze
            </span>
          </div>

          <h2 className="mt-1 font-poster text-[13vw] uppercase leading-[0.84] text-[#FAF7F2] sm:text-7xl lg:text-[108px]">
            The Pivot
          </h2>

          <p className="mt-3 max-w-xl font-serif-ed text-base italic leading-relaxed text-[#F4EFE7]/90 md:text-xl">
            &ldquo;Perplexity has evolved from an answer engine to a work agent.&rdquo;
          </p>
          <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#2DD4BF]">
            — Aravind Srinivas, Dec 14, 2026 · Monthly revenue +50% in March 2026 alone
          </div>

          {/* Crisp Legacy → Current strip */}
          <div className="mt-4 grid grid-cols-1 gap-0 border border-[#FAF7F2]/35 sm:grid-cols-2">
            <div className="border-b border-[#FAF7F2]/25 p-3 sm:border-b-0 sm:border-r">
              <div className="font-mono text-[9.5px] font-bold uppercase text-[#FDA4AF]">Legacy (2022–2025)</div>
              <div className="mt-0.5 text-xs text-[#FAF7F2]/80">Web search · Failed ads · Lawsuits &amp; free-tier burn</div>
            </div>
            <div className="bg-[#FAF7F2]/10 p-3">
              <div className="font-mono text-[9.5px] font-bold uppercase text-[#5EEAD4]">Agentic (Late 2026)</div>
              <div className="mt-0.5 text-xs font-semibold text-[#FAF7F2]">Multi-model orchestration · Computer · Enterprise FDE</div>
            </div>
          </div>
        </div>

        {/* RIGHT 5 COLS: Bespoke Studio Compute Monolith Sculpture */}
        <div className="relative hidden justify-end lg:col-span-5 lg:flex">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[275px] w-[275px] border-[6px] border-[#FAF7F2] bg-[#0B4F4A] shadow-[16px_16px_0_rgba(4,28,26,0.65)] xl:h-[310px] xl:w-[310px]"
          >
            <img
              src="./images/pivot-agent.jpg"
              alt="Precision obsidian-glass AI monolith cube on deep emerald-teal background"
              className="h-full w-full object-cover"
            />
            <div className="absolute -bottom-3 -left-4 bg-[#FAF7F2] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0B4F4A]">
              74% of 1Q+ Tokens = Agents
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom: Interactive 6-Product Suite Tear-Sheet */}
      <div className="relative z-10 mt-4 border-2 border-[#FAF7F2] bg-[#F4EFE7] text-[#141414] shadow-[10px_10px_0_rgba(4,28,26,0.6)]">
        {/* Horizontal selector tabs */}
        <div className="grid grid-cols-2 border-b-2 border-[#141414] sm:grid-cols-3 lg:grid-cols-6">
          {PRODUCT_SUITE.map((p, i) => {
            const act = i === idx;
            return (
              <button
                key={p.name}
                type="button"
                onClick={() => setIdx(i)}
                className={`cursor-pointer border-b border-r border-[#141414]/25 px-3 py-2.5 text-left transition last:border-r-0 lg:border-b-0 ${
                  act ? 'bg-[#141414] text-[#FAF7F2]' : 'hover:bg-[#E7DFD2]'
                }`}
              >
                <div className={`font-mono text-[8.5px] font-bold uppercase ${act ? 'text-[#2DD4BF]' : 'text-[#0B4F4A]'}`}>
                  0{i + 1} · {p.tag.split(' ')[0]}
                </div>
                <div className="mt-0.5 truncate text-[11px] font-bold">{p.name}</div>
              </button>
            );
          })}
        </div>

        {/* Active product details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.name}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="grid grid-cols-1 gap-4 px-5 py-3.5 md:grid-cols-12 md:items-center"
          >
            <div className="md:col-span-3">
              <div className="font-mono text-[9.5px] font-bold uppercase text-[#0B4F4A]">{active.launch}</div>
              <h3 className="font-poster text-2xl uppercase leading-none text-[#141414] md:text-3xl">
                {active.name}
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-[#262626] md:col-span-6">{active.capability}</p>
            <div className="border-l-0 border-[#0B4F4A] md:col-span-3 md:border-l-4 md:pl-4">
              <div className="font-mono text-[9px] font-bold uppercase text-[#0B4F4A]">Target &amp; Pricing</div>
              <div className="mt-0.5 text-[11px] font-semibold text-[#141414]">{active.pricing}</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
