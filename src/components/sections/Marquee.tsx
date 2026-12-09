import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { marqueeStack } from '../../content/site';
import { prefersReducedMotion } from '../motion/reducedMotion';

export function Marquee({ lang }: { lang: 'vi' | 'en' }) {
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const el = track.current;
      if (!el) return;

      let offset = 0;
      const speed = 0.6;

      const tick = () => {
        offset -= speed;
        const half = el.scrollWidth / 2;
        if (half > 0 && offset <= -half) offset += half;
        el.style.transform = `translate3d(${offset}px, 0, 0)`;
      };

      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
    { scope: track, dependencies: [lang] },
  );

  return (
    <section
      data-theme="dark"
      className="relative overflow-hidden border-y border-white/10 py-5 select-none"
      aria-hidden
    >
      <div className="[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div ref={track} className="flex w-max items-center gap-10 will-change-transform">
          {Array.from({ length: 4 }).flatMap((_, group) =>
            marqueeStack.map((item) => (
              <span
                key={`${group}-${item}`}
                className="flex items-center gap-10 text-[15px] font-medium tracking-[-0.01em] text-gray-400 md:text-[17px]"
              >
                {item}
                <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}
