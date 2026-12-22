import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, Cloud, ShoppingBag, ArrowRight } from 'lucide-react';
import { EditorialHeader, Stamp } from '../ui/Primitives';

export const Slide07AmazonComet: React.FC = () => {
  const [focus, setFocus] = useState<'both' | 'desktop' | 'ios'>('both');

  return (
    <div className="flex h-full flex-col px-8 py-4 md:px-12 md:py-5">
      <EditorialHeader
        scriptKicker="Failure #4"
        headline="Amazon vs. Comet"
        subtitle="Nov 30, 2026 split ruling: federal court drew a hard architectural line between local desktop agents and cloud virtual browsers."
        accent="crimson"
        rightSlot={
          <div className="flex border border-[#141414]">
            {(
              [
                { id: 'both', label: 'Both' },
                { id: 'desktop', label: 'Desktop' },
                { id: 'ios', label: 'iOS Cloud' },
              ] as const
            ).map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFocus(t.id)}
                className={`cursor-pointer px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                  i > 0 ? 'border-l border-[#141414]' : ''
                } ${
                  focus === t.id ? 'bg-[#141414] text-[#FAF7F2]' : 'text-[#141414] hover:bg-[#E7DFD2]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        }
      />

      {/* Context banner */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-l-4 border-[#9E1B1E] bg-[#EAE2D6] px-4 py-2.5">
        <p className="text-xs font-medium text-[#141414]">
          <strong className="font-mono text-[10px] uppercase text-[#9E1B1E] mr-2">Nov 4, 2025 · N.D. Cal.</strong>
          Amazon sued to defend its <strong>$56B retail advertising ecosystem</strong> (2025 Q4 earnings via Nova Analytics) against Comet’s automated shopping agents.
        </p>
        <Stamp tone="ink">Discovery Resumed</Stamp>
      </div>

      {/* STARK HORIZONTAL ARCHITECTURAL SPLIT */}
      <div className="flex min-h-0 flex-1 flex-col gap-4">
        {/* TOP TRACK — DESKTOP CLIENT-SIDE (TEAL / DISMISSED) */}
        <motion.div
          animate={{ opacity: focus === 'ios' ? 0.35 : 1 }}
          onClick={() => setFocus(focus === 'desktop' ? 'both' : 'desktop')}
          className="grid flex-1 cursor-pointer grid-cols-1 items-center gap-6 border-2 border-[#0B4F4A] bg-[#0B4F4A] p-6 text-[#FAF7F2] lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FAF7F2]/75">
              Track 01 · Local Browser Execution
            </span>
            <h3 className="mt-1 font-poster text-4xl uppercase leading-[0.9] text-[#FAF7F2] md:text-5xl">
              CFAA Dismissed
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#FAF7F2]/85">
              Aug 2026: 9th Circuit vacated desktop injunction. Nov 30, 2026: Court dismissed federal CFAA claim because Comet runs locally on the user’s own machine.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[#FAF7F2]/25 pt-4 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center border-2 border-[#FAF7F2]">
                <Monitor className="h-6 w-6" />
              </div>
              <div className="mt-1.5 font-mono text-[10px] font-bold uppercase">User Desktop</div>
              <div className="font-mono text-[9px] text-[#FAF7F2]/65">Own IP &amp; Cookie</div>
            </div>

            <div className="relative flex-1 px-2">
              <div className="h-[2px] w-full bg-[#FAF7F2]/35" />
              <motion.div
                className="absolute top-1/2 h-3 w-3 -translate-y-1/2 bg-[#FAF7F2]"
                animate={{ left: ['2%', '94%'] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
              />
              <div className="mt-3 text-center font-mono text-[10px] font-bold uppercase tracking-wider text-[#FAF7F2]">
                Direct User-Authorized Action
              </div>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center border-2 border-[#FAF7F2] bg-[#FAF7F2] text-[#0B4F4A]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <div className="mt-1.5 font-mono text-[10px] font-bold uppercase">Amazon.com</div>
              <div className="font-mono text-[9px] text-[#FAF7F2]/65">Client Request</div>
            </div>
          </div>
        </motion.div>

        {/* BOTTOM TRACK — iOS CLOUD VIRTUAL BROWSER (CRIMSON / SURVIVES) */}
        <motion.div
          animate={{ opacity: focus === 'desktop' ? 0.35 : 1 }}
          onClick={() => setFocus(focus === 'ios' ? 'both' : 'ios')}
          className="grid flex-1 cursor-pointer grid-cols-1 items-center gap-6 border-2 border-[#9E1B1E] bg-[#9E1B1E] p-6 text-[#FAF7F2] lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#FAF7F2]/75">
              Track 02 · Comet for iOS Cloud VM
            </span>
            <h3 className="mt-1 font-poster text-4xl uppercase leading-[0.9] text-[#FAF7F2] md:text-5xl">
              CFAA Survives
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#FAF7F2]/85">
              Court kept the iOS CFAA claim alive — plus CA CDAFA &amp; contract-interference claims. Perplexity disabled the iOS shopping agent during litigation.
            </p>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-[#FAF7F2]/25 pt-4 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center border-2 border-[#FAF7F2]">
                <Smartphone className="h-6 w-6" />
              </div>
              <div className="mt-1.5 font-mono text-[10px] font-bold uppercase">iOS App</div>
            </div>

            <ArrowRight className="h-5 w-5 shrink-0 text-[#FAF7F2]/60" />

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center border-2 border-[#FAF7F2] bg-[#141414] text-[#FAF7F2]">
                <Cloud className="h-6 w-6" />
              </div>
              <div className="mt-1.5 font-mono text-[10px] font-bold uppercase">Perplexity Cloud</div>
              <div className="font-mono text-[9px] text-[#FAF7F2]/75">Virtual Browser Relay</div>
            </div>

            <div className="relative flex-1 px-1">
              <div className="h-[2px] w-full bg-[#FAF7F2]/40" />
              <motion.div
                className="absolute top-1/2 h-3 w-3 -translate-y-1/2 bg-[#141414] border border-[#FAF7F2]"
                animate={{ left: ['2%', '92%'] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
              />
              <div className="mt-3 text-center font-mono text-[10px] font-bold uppercase tracking-wider">
                Proxy / Flagged
              </div>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center border-2 border-[#FAF7F2] bg-[#FAF7F2] text-[#9E1B1E]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <div className="mt-1.5 font-mono text-[10px] font-bold uppercase">Amazon.com</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
