import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CropMarks, CaveatTooltip, AnimatedNumber } from '../ui/Primitives';

export const Slide01Title: React.FC = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * -8 });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden px-8 py-5 md:px-14 md:py-6"
    >
      <CropMarks dark />

      {/* Sweeping white editorial wave ribbon (echoing Reference #2) */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-14 left-0 right-0 h-32 w-full opacity-95"
      >
        <motion.path
          d="M 0 135 C 320 205, 640 35, 1020 110 C 1220 150, 1360 120, 1440 90 L 1440 126 C 1350 155, 1210 182, 1010 144 C 650 75, 320 240, 0 175 Z"
          fill="#FAF7F2"
          initial={{ opacity: 0, pathLength: 0.5 }}
          animate={{ opacity: 1, pathLength: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Top row metadata */}
      <div className="relative z-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="border border-[#FAF7F2]/60 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#FAF7F2]">
            Dossier · Dec 2026
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#FAF7F2]/75 sm:inline">
            Founded Aug 2022 · 12-Slide Briefing
          </span>
        </div>
        <CaveatTooltip
          darkSurface
          label="Disclosure"
          title="December 2026 Figures Are Unaudited"
          body="Company-reported headline figures ($1B+ ARR, -47% cash burn, 52 of F100) are unaudited. Round size and Nvidia's exact equity stake remain undisclosed; major lawsuits remain active into 2027."
        />
      </div>

      {/* Center Poster Lockup: Script + HUGE Condensed Type + Overlapping Studio Sculpture */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-0">
        {/* Expressive script kicker cleanly ABOVE giant poster word & photo frame */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-30 mb-14 font-script text-4xl font-bold text-[#FAF7F2] drop-shadow-[0_2px_10px_rgba(20,10,10,0.45)] md:mb-20 md:text-5xl lg:text-6xl"
        >
          Strategic Case Study
        </motion.div>

        <div className="relative flex w-full items-center justify-center">
          {/* HUGE full-bleed background poster word */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-poster select-none whitespace-nowrap text-center text-[17vw] uppercase leading-[0.82] tracking-[-0.01em] text-[#FAF7F2] md:text-[15.5vw] lg:text-[215px]"
          >
            PERPLEXITY
          </motion.h1>

          {/* Studio editorial sculpture overlapping center letters (Lagunitas / Portfolio effect!) */}
          <motion.div
            animate={{
              rotateY: tilt.x,
              rotateX: tilt.y,
            }}
            transition={{ type: 'spring', stiffness: 120, damping: 16 }}
            style={{ perspective: 1000 }}
            className="absolute z-20 flex items-center justify-center"
          >
            <div className="relative h-[220px] w-[170px] overflow-hidden border-[6px] border-[#FAF7F2] bg-[#9E1B1E] shadow-[0_28px_60px_rgba(20,10,10,0.55)] md:h-[300px] md:w-[230px] lg:h-[335px] lg:w-[258px]">
              <img
                src="./images/hero-cover.jpg"
                alt="Sculptural obsidian-glass prism representing AI search and autonomous agents"
                className="h-full w-full object-cover scale-[1.04]"
              />
            </div>
          </motion.div>
        </div>

        {/* Crisp Editorial Subhead cleanly below photo frame */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="relative z-20 mt-14 max-w-2xl px-4 text-center font-serif-ed text-sm italic text-[#FAF7F2] md:mt-20 md:text-lg"
        >
          Why the ad-supported &ldquo;Google Killer&rdquo; consumer search model failed —
          <br className="hidden sm:block" /> and how the 2026 enterprise agent pivot saved it.
        </motion.p>
      </div>

      {/* Bottom Minimal Typographic Metric Bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="relative z-20 grid grid-cols-2 gap-4 border-t border-[#FAF7F2]/35 pt-3 md:grid-cols-4"
      >
        {[
          { label: 'Valuation (Dec ’26)', val: <AnimatedNumber value={35} prefix="$" suffix="B" />, note: 'Nvidia-backed (+75%)' },
          { label: 'Annual Run Rate', val: <AnimatedNumber value={1.0} decimals={1} prefix="$" suffix="B+" />, note: '4.5× YoY · Unaudited' },
          { label: 'Cash Burn Change', val: <AnimatedNumber value={47} prefix="-" suffix="%" />, note: '~56% gross margin' },
          { label: 'Consumer Share', val: <AnimatedNumber value={0.9} decimals={1} suffix="%" />, note: 'Down from 1.7% peak' },
        ].map((m) => (
          <div key={m.label} className="flex items-baseline justify-between gap-2 md:block">
            <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#FAF7F2]/75">
              {m.label}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-poster text-3xl leading-none text-[#FAF7F2] md:text-4xl">
                {m.val}
              </span>
              <span className="hidden font-mono text-[9.5px] text-[#FAF7F2]/70 xl:inline">{m.note}</span>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
