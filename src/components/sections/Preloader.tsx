import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '../motion/reducedMotion';
import { Logo } from '../ui/Logo';

const KEY = 'portfolio:preloaded';

export function Preloader({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(KEY) && !prefersReducedMotion();
    } catch {
      return !prefersReducedMotion();
    }
  });
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible) {
      onDone();
      return;
    }

    const tl = gsap.timeline();
    tl.fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power2.out' });
    tl.to(rootRef.current, { autoAlpha: 0, duration: 0.5, ease: 'power2.inOut' }, '+=0.1');
    tl.add(() => {
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {
        /* storage unavailable */
      }
      setVisible(false);
      onDone();
    });

    return () => {
      tl.kill();
    };
  }, [visible, onDone]);

  if (!visible) return null;

  return (
    <div ref={rootRef} className="fixed inset-0 z-[200] grid place-items-center bg-black">
      <span className="sr-only">Loading</span>
      <div aria-hidden className="flex flex-col items-center gap-6">
        <Logo className="h-10 w-10 text-white" />
        <div className="h-1 w-40 overflow-hidden rounded-full bg-white/15">
          <div ref={barRef} className="h-full w-full origin-left rounded-full bg-white" />
        </div>
      </div>
    </div>
  );
}
