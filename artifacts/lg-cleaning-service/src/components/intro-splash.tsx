import { useEffect, useState } from 'react';
import { LOGO_SRC } from '@/lib/business';

/** How long the intro stays fully visible before fading out (ms). */
const LEAVE_AT_MS = 2200;
/** When the intro is removed from the DOM entirely (ms). */
const DONE_AT_MS = 2900;

type Phase = 'play' | 'leave' | 'done';

/**
 * Full-screen animated brand intro, shown on every full page load.
 * Auto-dismisses after ~2.9s; a click, tap, or keypress skips it early.
 * Skipped entirely for visitors who prefer reduced motion.
 */
export function IntroSplash() {
  const [phase, setPhase] = useState<Phase>('play');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('done');
      return;
    }

    document.body.classList.add('intro-lock-scroll');

    const skip = () => setPhase((current) => (current === 'play' ? 'leave' : current));
    const leaveTimer = window.setTimeout(() => setPhase('leave'), LEAVE_AT_MS);
    const doneTimer = window.setTimeout(() => setPhase('done'), DONE_AT_MS);

    window.addEventListener('pointerdown', skip);
    window.addEventListener('keydown', skip);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
      document.body.classList.remove('intro-lock-scroll');
    };
  }, []);

  // Release the scroll lock as soon as the exit fade begins.
  useEffect(() => {
    if (phase !== 'play') document.body.classList.remove('intro-lock-scroll');
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      className={`intro-splash${phase === 'leave' ? ' intro-splash-leave' : ''}`}
      aria-hidden="true"
      data-testid="intro-splash"
    >
      <div className="intro-core">
        <div className="intro-glow" />
        <ul className="intro-bubbles" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, index) => <li key={index} />)}
        </ul>
        <span className="intro-spark intro-spark-1" aria-hidden="true">✦</span>
        <span className="intro-spark intro-spark-2" aria-hidden="true">✦</span>
        <span className="intro-spark intro-spark-3" aria-hidden="true">✦</span>
        <span className="intro-spark intro-spark-4" aria-hidden="true">✦</span>
        <img className="intro-logo" src={LOGO_SRC} alt="" draggable={false} />
        <span className="intro-shimmer" aria-hidden="true" />
      </div>
      <span className="intro-skip" aria-hidden="true">Tap anywhere to skip</span>
    </div>
  );
}