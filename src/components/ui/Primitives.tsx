import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Info } from 'lucide-react';

export const Stamp: React.FC<{
  children: React.ReactNode;
  tone?: 'crimson' | 'teal' | 'ink' | 'cream';
  className?: string;
}> = ({ children, tone = 'crimson', className = '' }) => {
  const styles: Record<string, string> = {
    crimson: 'bg-[#9E1B1E] text-[#FAF7F2] border-[#9E1B1E]',
    teal: 'bg-[#0B4F4A] text-[#F4EFE7] border-[#0B4F4A]',
    ink: 'bg-[#141414] text-[#F4EFE7] border-[#141414]',
    cream: 'bg-transparent text-[#FAF7F2] border-[#FAF7F2]/60',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${styles[tone]} ${className}`}
    >
      {children}
    </span>
  );
};

export const CaveatTooltip: React.FC<{
  label?: string;
  title: string;
  body: string;
  darkSurface?: boolean;
  align?: 'left' | 'right';
}> = ({ label = 'Note', title, body, darkSurface = false, align = 'right' }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative inline-flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={`inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition ${
          darkSurface
            ? 'border-[#F4EFE7]/45 text-[#F4EFE7] hover:bg-[#F4EFE7] hover:text-[#141414]'
            : 'border-[#141414]/35 text-[#141414] hover:bg-[#141414] hover:text-[#F4EFE7]'
        }`}
      >
        <AlertTriangle className="h-3 w-3" />
        {label}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.14 }}
            className={`absolute top-full z-50 mt-2 w-72 border-2 border-[#141414] bg-[#FAF7F2] p-3.5 text-left text-[#141414] shadow-[6px_6px_0_#141414] ${
              align === 'right' ? 'right-0' : 'left-0'
            }`}
          >
            <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#9E1B1E]">
              <Info className="h-3.5 w-3.5" /> {title}
            </div>
            <p className="text-xs leading-relaxed text-[#262626]">{body}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const AnimatedNumber: React.FC<{
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}> = ({ value, decimals = 0, prefix = '', suffix = '', duration = 850 }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return (
    <span className="tabular-nums">
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export const CropMarks: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const color = dark ? 'text-[#FAF7F2]/45' : 'text-[#141414]/35';
  return (
    <>
      <span className={`pointer-events-none absolute left-3 top-2 font-mono text-xs ${color}`}>×</span>
      <span className={`pointer-events-none absolute right-3 top-2 font-mono text-xs ${color}`}>×</span>
      <span className={`pointer-events-none absolute bottom-2 left-3 font-mono text-xs ${color}`}>×</span>
      <span className={`pointer-events-none absolute bottom-2 right-3 font-mono text-xs ${color}`}>×</span>
    </>
  );
};

export const EditorialHeader: React.FC<{
  scriptKicker: string;
  headline: string;
  subtitle?: string;
  accent?: 'crimson' | 'teal' | 'cream';
  rightSlot?: React.ReactNode;
}> = ({ scriptKicker, headline, subtitle, accent = 'crimson', rightSlot }) => {
  const headlineColor =
    accent === 'teal'
      ? 'text-[#0B4F4A]'
      : accent === 'cream'
      ? 'text-[#FAF7F2]'
      : 'text-[#9E1B1E]';
  const scriptColor = accent === 'cream' ? 'text-[#F4EFE7]/90' : 'text-[#141414]';
  const subColor = accent === 'cream' ? 'text-[#F4EFE7]/75' : 'text-[#404040]';
  const ruleColor = accent === 'cream' ? 'border-[#FAF7F2]/25' : 'border-[#141414]/20';

  return (
    <div className={`mb-4 flex flex-wrap items-end justify-between gap-4 border-b pb-3 ${ruleColor}`}>
      <div className="max-w-4xl">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0">
          <span className={`font-script text-2xl font-bold leading-none md:text-3xl ${scriptColor}`}>
            {scriptKicker}
          </span>
          <h2 className={`font-poster text-4xl uppercase leading-[0.95] md:text-[52px] ${headlineColor}`}>
            {headline}
          </h2>
        </div>
        {subtitle && <p className={`mt-1.5 text-xs font-medium md:text-[13px] ${subColor}`}>{subtitle}</p>}
      </div>
      {rightSlot && <div className="flex items-center gap-2 pb-1">{rightSlot}</div>}
    </div>
  );
};
