import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpDown } from 'lucide-react';
import { EditorialHeader, CaveatTooltip, Stamp } from '../ui/Primitives';
import {
  SESSION_SHARE_SERIES,
  ARR_MILESTONES,
  COMPETITIVE_MATRIX,
} from '../../data/reportData';

export const Slide04Distribution: React.FC = () => {
  const [view, setView] = useState<'charts' | 'matrix'>('charts');
  const [showChatGPT, setShowChatGPT] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'sharePct' | 'yoyPct'>('sharePct');
  const [sortDir, setSortDir] = useState<'desc' | 'asc'>('desc');

  const sortedMatrix = useMemo(() => {
    return [...COMPETITIVE_MATRIX].sort((a, b) =>
      sortDir === 'desc' ? b[sortBy] - a[sortBy] : a[sortBy] - b[sortBy]
    );
  }, [sortBy, sortDir]);

  const toggleSort = (col: 'sharePct' | 'yoyPct') => {
    if (sortBy === col) setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'));
    else {
      setSortBy(col);
      setSortDir('desc');
    }
  };

  const W = 740;
  const H = 195;
  const padL = 42;
  const padR = 116;
  const padT = 18;
  const padB = 26;
  const maxY = showChatGPT ? 100 : 10;
  const xFor = (i: number) => padL + (i / (SESSION_SHARE_SERIES.length - 1)) * (W - padL - padR);
  const yFor = (val: number) => padT + (1 - val / maxY) * (H - padT - padB);
  const pathFor = (key: 'perplexity' | 'gemini' | 'claude' | 'chatgpt') =>
    SESSION_SHARE_SERIES.map((d, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yFor(d[key]).toFixed(1)}`).join(' ');
  const yTicks = showChatGPT ? [0, 25, 50, 75, 100] : [0, 2, 4, 6, 8, 10];

  const BW = 740;
  const BH = 152;
  const bPadL = 46;
  const bPadR = 16;
  const bPadT = 24;
  const bPadB = 26;
  const bMax = 1150;
  const bSlot = (BW - bPadL - bPadR) / ARR_MILESTONES.length;

  return (
    <div className="flex h-full flex-col px-8 py-4 md:px-12 md:py-5">
      <EditorialHeader
        scriptKicker="Failure #1"
        headline="Distribution Crushed"
        subtitle="Consumer chatbot session share halved (1.7% → 0.9%, -27% YoY) even as agentic ARR quadrupled past $1B."
        accent="crimson"
        rightSlot={
          <div className="flex items-center gap-2">
            <CaveatTooltip
              label="Tracker Note"
              title="3rd-Party Methodology Gap"
              body="Similarweb web-only traffic put Perplexity at 2.0–3.0% (Jan 2026); StatCounter showed an anomalous 29.46% (ChatGPT 4.91%). Cross-platform Graphite/Similarweb data (89% mobile) is the most consistent."
            />
            <div className="flex border border-[#141414]">
              <button
                type="button"
                onClick={() => setView('charts')}
                className={`cursor-pointer px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                  view === 'charts' ? 'bg-[#141414] text-[#FAF7F2]' : 'text-[#141414] hover:bg-[#E7DFD2]'
                }`}
              >
                Charts
              </button>
              <button
                type="button"
                onClick={() => setView('matrix')}
                className={`cursor-pointer border-l border-[#141414] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                  view === 'matrix' ? 'bg-[#141414] text-[#FAF7F2]' : 'text-[#141414] hover:bg-[#E7DFD2]'
                }`}
              >
                Matrix
              </button>
            </div>
          </div>
        }
      />

      <AnimatePresence mode="wait">
        {view === 'charts' ? (
          <motion.div
            key="ft-charts"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="grid flex-1 grid-cols-1 gap-8 lg:min-h-0 lg:grid-cols-12"
          >
            {/* LEFT 8 COLS: Pure FT / Economist Bare-Grid Charts */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-8 lg:min-h-0">
              {/* Top Chart: Session Share */}
              <div className="flex flex-1 flex-col">
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#141414]">
                      Global AI Chatbot Session Share (Sep 2023 – Sep 2026)
                    </span>
                    <div className="font-mono text-[9.5px] text-[#737373]">
                      {showChatGPT
                        ? 'Full scale including ChatGPT (81.2% · 61.4B sessions/mo)'
                        : 'Challenger zoom (0–10%) · ChatGPT leads at 81.2%, omitted for visibility'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowChatGPT((v) => !v)}
                    className={`cursor-pointer border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                      showChatGPT
                        ? 'border-[#141414] bg-[#141414] text-[#FAF7F2]'
                        : 'border-[#9E1B1E] text-[#9E1B1E] hover:bg-[#9E1B1E] hover:text-[#FAF7F2]'
                    }`}
                  >
                    {showChatGPT ? 'Zoom Challengers' : 'Show ChatGPT (81.2%)'}
                  </button>
                </div>

                <div className="relative flex-1 min-h-[165px]">
                  <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" preserveAspectRatio="xMidYMid meet">
                    {yTicks.map((t) => (
                      <g key={t}>
                        <line
                          x1={padL}
                          y1={yFor(t)}
                          x2={W - padR}
                          y2={yFor(t)}
                          stroke={t === 0 ? '#141414' : 'rgba(20,20,20,0.12)'}
                          strokeWidth={t === 0 ? 1.2 : 1}
                        />
                        <text x={padL - 8} y={yFor(t) + 3} textAnchor="end" fill="#525252" fontSize="9.5" fontFamily="Space Mono, monospace">
                          {t}%
                        </text>
                      </g>
                    ))}
                    {SESSION_SHARE_SERIES.map((d, i) => (
                      <text key={d.label} x={xFor(i)} y={H - 7} textAnchor="middle" fill={hoveredIdx === i ? '#9E1B1E' : '#525252'} fontSize="9.5" fontWeight={hoveredIdx === i ? '700' : '400'} fontFamily="Space Mono, monospace">
                        {d.label}
                      </text>
                    ))}

                    {showChatGPT && (
                      <motion.path d={pathFor('chatgpt')} fill="none" stroke="#141414" strokeWidth="2.2" strokeDasharray="5 3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
                    )}
                    <motion.path d={pathFor('gemini')} fill="none" stroke="#737373" strokeWidth="1.9" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9 }} />
                    <motion.path d={pathFor('claude')} fill="none" stroke="#0B4F4A" strokeWidth="2.3" strokeDasharray="4 3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.0 }} />
                    <motion.path d={pathFor('perplexity')} fill="none" stroke="#9E1B1E" strokeWidth="3.2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1 }} />

                    <circle cx={xFor(4)} cy={yFor(1.7)} r="3.5" fill="#9E1B1E" />
                    {!showChatGPT && (
                      <text x={xFor(4)} y={yFor(1.7) - 9} textAnchor="middle" fill="#9E1B1E" fontSize="9" fontWeight="700" fontFamily="Space Mono, monospace">
                        1.7% peak
                      </text>
                    )}

                    {showChatGPT && (
                      <text x={xFor(7) + 8} y={yFor(81.2) + 3} fill="#141414" fontSize="9.5" fontWeight="700" fontFamily="Space Mono, monospace">ChatGPT 81.2%</text>
                    )}
                    <text x={xFor(7) + 8} y={yFor(7.2) + (showChatGPT ? -3 : 3)} fill="#0B4F4A" fontSize="9.5" fontWeight="700" fontFamily="Space Mono, monospace">Claude 7.2%</text>
                    {!showChatGPT && (
                      <>
                        <text x={xFor(7) + 8} y={yFor(4.9) + 3} fill="#525252" fontSize="9.5" fontWeight="700" fontFamily="Space Mono, monospace">Gemini 4.9%</text>
                        <text x={xFor(7) + 8} y={yFor(0.9) + 3} fill="#9E1B1E" fontSize="9.5" fontWeight="700" fontFamily="Space Mono, monospace">Perplexity 0.9%</text>
                      </>
                    )}

                    {hoveredIdx !== null && (
                      <g>
                        <line x1={xFor(hoveredIdx)} y1={padT} x2={xFor(hoveredIdx)} y2={H - padB} stroke="#9E1B1E" strokeDasharray="3 3" strokeOpacity="0.6" />
                        <circle cx={xFor(hoveredIdx)} cy={yFor(SESSION_SHARE_SERIES[hoveredIdx].perplexity)} r="4" fill="#9E1B1E" stroke="#F4EFE7" strokeWidth="1.5" />
                        <circle cx={xFor(hoveredIdx)} cy={yFor(SESSION_SHARE_SERIES[hoveredIdx].claude)} r="4" fill="#0B4F4A" stroke="#F4EFE7" strokeWidth="1.5" />
                        <circle cx={xFor(hoveredIdx)} cy={yFor(SESSION_SHARE_SERIES[hoveredIdx].gemini)} r="4" fill="#737373" stroke="#F4EFE7" strokeWidth="1.5" />
                      </g>
                    )}

                    {SESSION_SHARE_SERIES.map((_, i) => {
                      const colW = (W - padL - padR) / (SESSION_SHARE_SERIES.length - 1);
                      return (
                        <rect
                          key={i}
                          x={xFor(i) - colW / 2}
                          y={padT}
                          width={colW}
                          height={H - padT - padB}
                          fill="transparent"
                          className="cursor-crosshair"
                          onMouseEnter={() => setHoveredIdx(i)}
                          onMouseLeave={() => setHoveredIdx(null)}
                        />
                      );
                    })}
                  </svg>

                  {hoveredIdx !== null && (
                    <div className="pointer-events-none absolute right-2 top-1 border-2 border-[#141414] bg-[#FAF7F2] px-3 py-2 font-mono text-[10px] shadow-[4px_4px_0_#141414]">
                      <div className="mb-1 font-bold text-[#141414]">{SESSION_SHARE_SERIES[hoveredIdx].label}</div>
                      <div className="text-[#141414]">ChatGPT: {SESSION_SHARE_SERIES[hoveredIdx].chatgpt.toFixed(1)}%</div>
                      <div className="text-[#0B4F4A] font-bold">Claude: {SESSION_SHARE_SERIES[hoveredIdx].claude.toFixed(1)}%</div>
                      <div className="text-[#525252]">Gemini: {SESSION_SHARE_SERIES[hoveredIdx].gemini.toFixed(1)}%</div>
                      <div className="text-[#9E1B1E] font-bold">Perplexity: {SESSION_SHARE_SERIES[hoveredIdx].perplexity.toFixed(1)}%</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Chart: ARR Run Rate */}
              <div className="border-t-2 border-[#141414] pt-3">
                <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#141414]">
                    Perplexity Annualized Revenue Run Rate ($M, Jun 2024 – Nov 2026)
                  </span>
                  <div className="flex items-center gap-3 font-mono text-[9.5px] font-bold uppercase">
                    <span className="inline-flex items-center gap-1 text-[#737373]">
                      <span className="h-2.5 w-2.5 bg-[#A8A29E]" /> Search Era
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#0B4F4A]">
                      <span className="h-2.5 w-2.5 bg-[#0B4F4A]" /> Agentic Era
                    </span>
                  </div>
                </div>

                <div className="h-[145px]">
                  <svg viewBox={`0 0 ${BW} ${BH}`} className="h-full w-full" preserveAspectRatio="xMidYMid meet">
                    {[0, 250, 500, 750, 1000].map((v) => {
                      const y = bPadT + (1 - v / bMax) * (BH - bPadT - bPadB);
                      return (
                        <g key={v}>
                          <line x1={bPadL} y1={y} x2={BW - bPadR} y2={y} stroke={v === 0 ? '#141414' : 'rgba(20,20,20,0.1)'} />
                          <text x={bPadL - 8} y={y + 3} textAnchor="end" fill="#525252" fontSize="9" fontFamily="Space Mono, monospace">
                            {v === 1000 ? '$1B' : `$${v}M`}
                          </text>
                        </g>
                      );
                    })}

                    {(() => {
                      const px = bPadL + bSlot * 3;
                      return (
                        <g>
                          <line x1={px} y1={bPadT - 10} x2={px} y2={BH - bPadB} stroke="#9E1B1E" strokeWidth="1.5" strokeDasharray="4 3" />
                          <text x={px - 6} y={bPadT} textAnchor="end" fill="#9E1B1E" fontSize="9" fontWeight="700" fontFamily="Space Mono, monospace">
                            FEB 2026 PIVOT →
                          </text>
                        </g>
                      );
                    })()}

                    {ARR_MILESTONES.map((m, i) => {
                      const barW = bSlot * 0.54;
                      const x = bPadL + i * bSlot + (bSlot - barW) / 2;
                      const fullH = (m.value / bMax) * (BH - bPadT - bPadB);
                      const y = BH - bPadB - fullH;
                      const isAgent = m.era === 'agent';
                      const isHover = hoveredBar === i;
                      return (
                        <g
                          key={m.label}
                          className="cursor-pointer"
                          onMouseEnter={() => setHoveredBar(i)}
                          onMouseLeave={() => setHoveredBar(null)}
                        >
                          <motion.rect
                            x={x}
                            width={barW}
                            fill={isAgent ? (isHover ? '#9E1B1E' : '#0B4F4A') : isHover ? '#141414' : '#A8A29E'}
                            initial={{ y: BH - bPadB, height: 0 }}
                            animate={{ y, height: fullH }}
                            transition={{ duration: 0.65, delay: 0.08 + i * 0.06 }}
                          />
                          <text x={x + barW / 2} y={y - 5} textAnchor="middle" fill={isAgent ? '#0B4F4A' : '#404040'} fontSize="9.5" fontWeight="700" fontFamily="Space Mono, monospace">
                            {m.value === 1000 ? '$1.0B' : `$${m.value}M${m.value === 39 ? '*' : ''}`}
                          </text>
                          <text x={x + barW / 2} y={BH - 9} textAnchor="middle" fill={isHover ? '#9E1B1E' : '#525252'} fontSize="9" fontFamily="Space Mono, monospace">
                            {m.label}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <div className="mt-1 flex justify-between font-mono text-[9.5px] text-[#525252]">
                  <span>
                    {hoveredBar !== null
                      ? `${ARR_MILESTONES[hoveredBar].label}: ${ARR_MILESTONES[hoveredBar].note}`
                      : '*Jun 2024 ($39M) = Specter est. · Nov 2026 ($1.0B) = Unaudited run rate'}
                  </span>
                  <span>Graphite / Similarweb · Okara · Specter</span>
                </div>
              </div>
            </div>

            {/* RIGHT 4 COLS: Stark Typographic Scale Column (No rounded boxes!) */}
            <div className="flex flex-col justify-between border-l-0 border-[#141414] lg:col-span-4 lg:border-l-2 lg:pl-7">
              <div>
                <Stamp tone="crimson">No Default Surface</Stamp>
                <div className="mt-3 font-poster text-7xl leading-[0.86] text-[#9E1B1E] md:text-8xl">
                  81.2%
                </div>
                <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#141414]">
                  ChatGPT global session share (61.4B/mo)
                </p>

                <div className="mt-5 space-y-3 border-t border-[#141414]/20 pt-4">
                  {[
                    { name: 'Google Search', val: '90.04%', sub: '13.7B/day · 2.5B+ AI Overviews MAU', w: 90, col: 'bg-[#141414]' },
                    { name: 'ChatGPT', val: '1.2B WAU', sub: '81.2% chatbot share (+24% YoY)', w: 81, col: 'bg-[#404040]' },
                    { name: 'Claude', val: '7.2%', sub: '5.4B/mo (+1,901% YoY)', w: 45, col: 'bg-[#0B4F4A]' },
                    { name: 'Perplexity', val: '0.9%', sub: '669M/mo (-27% YoY)', w: 9, col: 'bg-[#9E1B1E]' },
                  ].map((r, i) => (
                    <div key={r.name}>
                      <div className="flex justify-between text-xs font-bold text-[#141414]">
                        <span>{r.name}</span>
                        <span className="font-mono tabular-nums">{r.val}</span>
                      </div>
                      <div className="mt-1 h-2.5 w-full bg-[#141414]/10">
                        <motion.div
                          className={`h-full ${r.col}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${r.w}%` }}
                          transition={{ duration: 0.7, delay: 0.1 + i * 0.07 }}
                        />
                      </div>
                      <div className="mt-0.5 font-mono text-[9.5px] text-[#525252]">{r.sub}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 border-t-2 border-[#141414] bg-[#EAE2D6] p-3 font-mono text-[10px] leading-relaxed text-[#262626]">
                <strong className="text-[#9E1B1E]">Secondary Telemetry:</strong> Web visits -13.21% Nov ’25 (239.7M) · U.S. Google searches -55% YoY · U.S. returning app users <strong className="text-[#0B4F4A]">+94%</strong>.
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="ft-matrix"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="flex flex-1 flex-col overflow-hidden"
          >
            <div className="ed-scroll flex-1 overflow-auto border-t-2 border-[#141414]">
              <table className="w-full min-w-[820px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-[#141414] font-mono text-[10px] font-bold uppercase tracking-wider text-[#141414]">
                    <th className="py-3 pr-4">Platform</th>
                    <th className="py-3 pr-4">Scale / Active Users (2026)</th>
                    <th className="py-3 pr-4">
                      <button type="button" onClick={() => toggleSort('sharePct')} className="inline-flex cursor-pointer items-center gap-1 hover:text-[#9E1B1E]">
                        Session Share <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="py-3 pr-4">
                      <button type="button" onClick={() => toggleSort('yoyPct')} className="inline-flex cursor-pointer items-center gap-1 hover:text-[#9E1B1E]">
                        YoY Trend <ArrowUpDown className="h-3 w-3" />
                      </button>
                    </th>
                    <th className="py-3 pr-4">AI Browser Surface</th>
                    <th className="py-3">Monetization</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141414]/20 text-xs">
                  {sortedMatrix.map((row) => (
                    <tr key={row.platform} className={row.highlight ? 'bg-[#9E1B1E]/10' : 'hover:bg-[#E7DFD2]/60'}>
                      <td className="py-4 pr-4 font-bold text-[#141414]">
                        {row.platform}
                        {row.highlight && <div className="mt-1"><Stamp tone="crimson">Case Subject</Stamp></div>}
                      </td>
                      <td className="py-4 pr-4 leading-relaxed text-[#262626]">{row.scale}</td>
                      <td className="py-4 pr-4 font-mono tabular-nums">
                        <div className={`text-base font-bold ${row.highlight ? 'text-[#9E1B1E]' : 'text-[#141414]'}`}>{row.sharePct}%</div>
                        <div className="text-[10px] text-[#525252]">{row.sessionsText}</div>
                      </td>
                      <td className="py-4 pr-4 font-mono font-bold tabular-nums">
                        <span className={`inline-block border px-2 py-0.5 text-[11px] ${row.yoyPct < 0 ? 'border-[#9E1B1E] bg-[#9E1B1E] text-white' : 'border-[#0B4F4A] text-[#0B4F4A]'}`}>
                          {row.yoyText}
                        </span>
                      </td>
                      <td className="py-4 pr-4 leading-relaxed text-[#262626]">{row.browser}</td>
                      <td className="py-4 leading-relaxed text-[#262626]">{row.monetization}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
