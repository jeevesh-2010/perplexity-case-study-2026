import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, ExternalLink } from 'lucide-react';
import { SOURCES, type SourceItem } from '../data/sources';

const CATEGORIES: Array<'All' | SourceItem['category']> = [
  'All',
  'Financials & Pivot',
  'Search & Market',
  'Legal & Scraping',
  'Security & Ops',
  'Product & Cloud',
];

export const SourcesDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState<'All' | SourceItem['category']>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SOURCES.filter((s) => {
      if (activeCat !== 'All' && s.category !== activeCat) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.url.toLowerCase().includes(q) ||
        String(s.id) === q
      );
    });
  }, [query, activeCat]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 z-50 cursor-pointer bg-[#141414]/55 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 320 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-2xl flex-col border-l-4 border-[#9E1B1E] bg-[#F4EFE7] text-[#141414] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#141414]/20 px-6 py-4">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-script text-2xl font-bold text-[#9E1B1E]">Index of</span>
                  <h3 className="font-poster text-3xl uppercase leading-none text-[#141414]">
                    Sources ({filtered.length})
                  </h3>
                </div>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#525252]">
                  {filtered.length} of {SOURCES.length} verified citations from dossier
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#141414] bg-transparent text-[#141414] transition hover:bg-[#9E1B1E] hover:border-[#9E1B1E] hover:text-white"
                aria-label="Close sources drawer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 border-b border-[#141414]/15 bg-[#ECE5D9] px-6 py-4">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#525252]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search citations by publisher, topic, or #ID..."
                  className="w-full border border-[#141414]/35 bg-[#FAF7F2] py-2 pl-9 pr-3 text-sm text-[#141414] placeholder-[#737373] outline-none focus:border-[#9E1B1E]"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => {
                  const active = activeCat === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCat(cat)}
                      className={`cursor-pointer border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition ${
                        active
                          ? 'border-[#9E1B1E] bg-[#9E1B1E] text-[#FAF7F2]'
                          : 'border-[#141414]/25 bg-transparent text-[#404040] hover:border-[#141414]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ed-scroll flex-1 overflow-y-auto px-6 py-3 allow-select">
              <div className="divide-y divide-[#141414]/12">
                {filtered.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start justify-between gap-3 py-2.5 transition hover:bg-[#EAE2D6] px-2 -mx-2"
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 min-w-[26px] items-center justify-center bg-[#141414] px-1 font-mono text-[10px] font-bold text-[#FAF7F2]">
                        {item.id}
                      </span>
                      <div>
                        <p className="text-xs font-semibold leading-snug text-[#141414] group-hover:text-[#9E1B1E]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 max-w-md truncate font-mono text-[10px] text-[#737373]">
                          {item.url}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#737373] transition group-hover:text-[#9E1B1E]" />
                  </a>
                ))}
                {filtered.length === 0 && (
                  <div className="py-12 text-center font-mono text-xs text-[#737373]">
                    No matching sources found.
                  </div>
                )}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
