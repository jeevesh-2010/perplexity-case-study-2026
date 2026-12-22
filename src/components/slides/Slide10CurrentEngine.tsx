import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EditorialHeader, CaveatTooltip } from '../ui/Primitives';

interface Pillar {
  id: 'product' | 'gtm' | 'infra';
  num: string;
  stat: string;
  statLabel: string;
  title: string;
  subtitle: string;
  details: { k: string; v: string; d: string }[];
  note: string;
}

const PILLARS: Pillar[] = [
  {
    id: 'product',
    num: '01',
    stat: '74%',
    statLabel: 'of 1+ quadrillion YTD tokens',
    title: 'Agentic Product Stack',
    subtitle: 'Computer, Personal Computer & Teammates',
    details: [
      { k: 'Orchestration', v: '19 Models', d: 'Cloud sandboxes (browser + CLI + apps) route subtasks dynamically.' },
      { k: 'Opus Share', v: '60–70%', d: 'Anthropic Opus still handles majority of complex agent reasoning.' },
      { k: 'Multiplayer', v: '16 Agents', d: 'Persistent role agents collaborating inside Slack, GitHub & Salesforce.' },
      { k: 'Internal Gain', v: '10–100×', d: 'CEO claim: Teammates root-cause X bugs before human merge.' },
    ],
    note: 'Autonomous tasks consume vastly more tokens than single-turn search queries.',
  },
  {
    id: 'gtm',
    num: '02',
    stat: '48%',
    statLabel: 'enterprise share of revenue',
    title: 'Enterprise FDE Model',
    subtitle: 'Forward-Deployed Engineering & Usage Billing',
    details: [
      { k: 'Fortune 100', v: '52 / 100', d: 'Builds on >12,000 enterprise accounts reported in Q1 2026.' },
      { k: 'Usage-Based', v: '>50% Rev', d: 'Replaces flat $20/mo consumer subs with compute-metered billing.' },
      { k: 'FDE Pairing', v: 'Embedded', d: 'Engineers embed inside enterprises to wire internal document indexing.' },
      { k: 'Sales Ramp', v: '5 → 20–30', d: 'CEO claims 4–5× rev growth w/ only 10–20% headcount expansion.' },
    ],
    note: 'CEO 10–20% headcount claim contrasts with FourWeekMBA public-profile estimate (-4.7% YoY).',
  },
  {
    id: 'infra',
    num: '03',
    stat: '~56%',
    statLabel: 'gross margin (+19 pts lift)',
    title: 'Nvidia & Multi-Cloud',
    subtitle: 'Margin Repair & Vendor Independence',
    details: [
      { k: 'Nvidia Round', v: '$35B Val', d: 'Post-trains & hardens open-weight Nemotron models on real agent feedback.' },
      { k: 'Azure Deal', v: '$750M / 3yr', d: 'Jan 2026 Foundry access (OpenAI, Anthropic, xAI); AWS remains primary.' },
      { k: 'In-House Savings', v: '~$100M/yr', d: 'Sonar (Llama 3.3), PPLX 27B, R1 1776, DeepSeek & GLM post-trains.' },
      { k: 'Frontier Lab', v: '10K+ GPUs', d: 'Launched Nov 2026 for RL agent models to cut Opus dependency.' },
    ],
    note: 'Nvidia backs Nemotron so enterprises keep running agent workloads on Nvidia silicon.',
  },
];

export const Slide10CurrentEngine: React.FC = () => {
  const [selected, setSelected] = useState<Pillar['id']>('infra');
  const active = PILLARS.find((p) => p.id === selected) ?? PILLARS[0];

  return (
    <div className="flex h-full flex-col px-8 py-4 md:px-12 md:py-5">
      <div className="stripe-teal absolute left-0 right-0 top-0 h-2" />

      <EditorialHeader
        scriptKicker="Current Engine"
        headline="The 3-Pillar Stack"
        subtitle="Three interlocking systems turned a margin-negative search startup into a usage-metered enterprise agent platform."
        accent="teal"
        rightSlot={
          <CaveatTooltip
            label="Cloud Note"
            title="AWS Stays Primary"
            body="Even amid Amazon's Comet lawsuit, AWS stayed Perplexity's primary cloud provider. The $750M Azure deal eliminated single-cloud bottlenecks."
          />
        }
      />

      {/* Swiss 3-Column Poster Grid (No rounded boxes!) */}
      <div className="grid grid-cols-1 border-y-2 border-[#141414] md:grid-cols-3">
        {PILLARS.map((p, i) => {
          const act = p.id === selected;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(p.id)}
              onMouseEnter={() => setSelected(p.id)}
              className={`group cursor-pointer p-5 text-left transition ${
                i > 0 ? 'border-t-2 border-[#141414] md:border-l-2 md:border-t-0' : ''
              } ${act ? 'bg-[#0B4F4A] text-[#FAF7F2]' : 'bg-transparent text-[#141414] hover:bg-[#EAE2D6]'}`}
            >
              <div className="flex items-start justify-between">
                <span className={`font-mono text-xs font-bold tracking-[0.18em] ${act ? 'text-[#5EEAD4]' : 'text-[#0B4F4A]'}`}>
                  PILLAR {p.num}
                </span>
                <span className={`font-mono text-[10px] font-bold uppercase ${act ? 'text-[#FAF7F2]/80' : 'text-[#737373]'}`}>
                  {act ? 'ACTIVE' : 'INSPECT'}
                </span>
              </div>

              <div className={`mt-2 font-poster text-7xl leading-[0.85] tabular-nums md:text-[84px] ${act ? 'text-[#FAF7F2]' : 'text-[#0B4F4A]'}`}>
                {p.stat}
              </div>
              <div className={`mt-1 font-mono text-[10px] uppercase tracking-wider ${act ? 'text-[#FAF7F2]/80' : 'text-[#525252]'}`}>
                {p.statLabel}
              </div>

              <h3 className="mt-4 font-poster text-2xl uppercase leading-none">{p.title}</h3>
              <p className={`mt-1 text-xs ${act ? 'text-[#FAF7F2]/80' : 'text-[#525252]'}`}>{p.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Bottom Full-Width Dark Ink Mechanics Band */}
      <div className="mt-5 flex min-h-0 flex-1 flex-col justify-between bg-[#121110] p-6 text-[#FAF7F2]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="flex flex-1 flex-col justify-between"
          >
            <div>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#FAF7F2]/20 pb-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-script text-2xl font-bold text-[#2DD4BF]">Pillar {active.num}</span>
                  <h4 className="font-poster text-2xl uppercase tracking-wide text-[#FAF7F2]">
                    {active.title} — Mechanics
                  </h4>
                </div>
                <span className="font-mono text-[10px] uppercase text-[#A1A1AA]">
                  Hover or click any column above
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {active.details.map((d) => (
                  <div key={d.k} className="border-l-2 border-[#2DD4BF] pl-3.5">
                    <div className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#A1A1AA]">
                      {d.k}
                    </div>
                    <div className="mt-1 font-poster text-3xl leading-none text-[#2DD4BF] tabular-nums">
                      {d.v}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#E4E4E7]">{d.d}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-[#FAF7F2]/15 pt-2.5 font-mono text-[10px] text-[#A1A1AA]">
              <span>{active.note}</span>
              <span className="font-bold text-[#FAF7F2]">AWS · Azure ($750M) · Nvidia Nemotron</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
