import React, { useEffect, useState } from 'react';
import { PresentationShell } from './components/PresentationShell';
import { SECTIONS, SLIDE_TITLES } from './data/reportData';
import { Slide01Title } from './components/slides/Slide01Title';
import { Slide02ExecSummary } from './components/slides/Slide02ExecSummary';
import { Slide03FoundingTimeline } from './components/slides/Slide03FoundingTimeline';
import { Slide04Distribution } from './components/slides/Slide04Distribution';
import { Slide05UnitEconomics } from './components/slides/Slide05UnitEconomics';
import { Slide06LegalMinefield } from './components/slides/Slide06LegalMinefield';
import { Slide07AmazonComet } from './components/slides/Slide07AmazonComet';
import { Slide08OperationalCracks } from './components/slides/Slide08OperationalCracks';
import { Slide09Pivot } from './components/slides/Slide09Pivot';
import { Slide10CurrentEngine } from './components/slides/Slide10CurrentEngine';
import { Slide11Scorecard } from './components/slides/Slide11Scorecard';
import { Slide12Outlook } from './components/slides/Slide12Outlook';

const SLIDES: React.ComponentType[] = [
  Slide01Title,
  Slide02ExecSummary,
  Slide03FoundingTimeline,
  Slide04Distribution,
  Slide05UnitEconomics,
  Slide06LegalMinefield,
  Slide07AmazonComet,
  Slide08OperationalCracks,
  Slide09Pivot,
  Slide10CurrentEngine,
  Slide11Scorecard,
  Slide12Outlook,
];

export default function App() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [transitionAxis, setTransitionAxis] = useState<'x' | 'y'>('x');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Never hijack arrow keys when the user is typing in the Sources search box
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setTransitionAxis('x');
        setDirection(1);
        setSlideIndex((prev) => Math.min(prev + 1, SLIDE_TITLES.length - 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setTransitionAxis('x');
        setDirection(-1);
        setSlideIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setTransitionAxis('y');
        setDirection(1);
        setSlideIndex((prev) => {
          const curSec = SECTIONS.findIndex(
            (s) => prev >= s.startSlide && prev <= s.endSlide
          );
          const nextSec = Math.min(curSec + 1, SECTIONS.length - 1);
          return SECTIONS[nextSec].startSlide;
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setTransitionAxis('y');
        setDirection(-1);
        setSlideIndex((prev) => {
          const curSec = SECTIONS.findIndex(
            (s) => prev >= s.startSlide && prev <= s.endSlide
          );
          const prevSec = Math.max(curSec - 1, 0);
          return SECTIONS[prevSec].startSlide;
        });
      }
      // Strictly arrow keys only for navigation (Space, PageUp, PageDown, etc. intentionally do nothing)
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const ActiveSlide = SLIDES[slideIndex];

  return (
    <PresentationShell
      slideIndex={slideIndex}
      direction={direction}
      transitionAxis={transitionAxis}
    >
      <ActiveSlide />
    </PresentationShell>
  );
}
