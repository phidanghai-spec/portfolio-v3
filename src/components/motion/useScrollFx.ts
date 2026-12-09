import type { RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { prefersReducedMotion } from './reducedMotion';

gsap.registerPlugin(ScrollTrigger, SplitText);

export function useScrollFx(scope: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const root = scope.current;
      if (!root) return;

      const splits: SplitText[] = [];

      root.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
        const split = SplitText.create(el, { type: 'chars', mask: 'chars', autoSplit: true });
        splits.push(split);

        gsap.from(split.chars, {
          yPercent: 105,
          rotationX: -24,
          transformPerspective: 800,
          duration: 0.95,
          ease: 'expo.out',
          stagger: 0.018,
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });

      const wide = window.matchMedia('(min-width: 1024px)').matches;
      root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        if (!wide && el.hasAttribute('data-reveal-desktop')) return;
        gsap.from(el, {
          y: 44,
          rotationX: 6,
          scale: 0.98,
          autoAlpha: 0,
          transformPerspective: 1100,
          duration: 0.95,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      });

      root.querySelectorAll<HTMLElement>('[data-scrub-words]').forEach((el) => {
        const split = SplitText.create(el, { type: 'words' });
        splits.push(split);
        gsap.from(split.words, {
          opacity: 0.15,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: true,
          },
        });
      });

      root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const distance = Number(el.dataset.parallax) || 120;
        gsap.fromTo(
          el,
          { y: -distance / 2 },
          {
            y: distance / 2,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
      });

      root.querySelectorAll<HTMLElement>('[data-image-reveal]').forEach((wrapper) => {
        const image = wrapper.querySelector('img');
        gsap.from(wrapper, {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.15,
          ease: 'expo.out',
          scrollTrigger: { trigger: wrapper, start: 'top 88%', once: true },
        });
        if (image) {
          gsap.from(image, {
            scale: 1.24,
            duration: 1.35,
            ease: 'expo.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: wrapper, start: 'top 88%', once: true },
          });
        }
      });

      root.querySelectorAll<SVGPathElement>('[data-draw]').forEach((path) => {
        gsap.from(path, {
          strokeDashoffset: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: path.closest('section') ?? path,
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: true,
          },
        });
      });

      // Illuminate WorkWave milestone dots cleanly into Apple Blue as user scrolls through Experience
      root.querySelectorAll<HTMLElement>('[data-wave-dot]').forEach((dot) => {
        const idx = Number(dot.dataset.waveDot) || 0;
        gsap.to(dot, {
          backgroundColor: '#0071e3',
          scale: 1.2,
          boxShadow: '0 0 0 5px #fff, 0 0 0 9px rgb(0 113 227 / 0.18)',
          duration: 0.45,
          ease: 'expo.out',
          delay: idx * 0.12,
          scrollTrigger: {
            trigger: dot,
            start: 'top 78%',
            once: true,
          },
        });
      });

      root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count) || 0;
        const node = el.querySelector<HTMLElement>('[data-count-value]') ?? el;
        const counter = { value: 0 };

        node.textContent = '0';
        gsap.to(counter, {
          value: end,
          duration: 1.6,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => {
            node.textContent = String(Math.round(counter.value));
          },
        });
      });

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh);
      document.fonts?.ready.then(refresh);

      return () => {
        window.removeEventListener('load', refresh);
        splits.forEach((split) => split.revert());
      };
    },
    { scope, dependencies: deps },
  );
}
