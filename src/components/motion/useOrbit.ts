import type { RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { prefersReducedMotion } from './reducedMotion';

gsap.registerPlugin(ScrollTrigger);

export const ORBIT_RINGS = [
  { rx: 0.34, ry: 0.29, speed: 0.12 },
  { rx: 0.49, ry: 0.45, speed: 0.12 },
] as const;

export function useOrbit(stage: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useGSAP(
    () => {
      const root = stage.current;
      if (!root) return;

      const items = Array.from(root.querySelectorAll<HTMLElement>('[data-orbit]')).map((el) => ({
        el,
        half: 0,
        halfH: 0,
        visible: true,
        x: 0,
        y: 0,
        push: 0,
        ring: ORBIT_RINGS[Number(el.dataset.ring) === 1 ? 1 : 0],
        angle: (Number(el.dataset.angle) || 0) * (Math.PI / 180),
      }));

      let width = 0;
      let height = 0;
      const measure = () => {
        width = root.clientWidth;
        height = root.clientHeight;
        for (const item of items) {
          item.half = item.el.offsetWidth / 2;
          item.halfH = item.el.offsetHeight / 2;
          item.visible = item.el.offsetWidth > 0;
        }
      };

      const GAP = 8;
      const MAX_PUSH = 48;
      const resolveOverlaps = (smoothing: number) => {
        const live = items.filter((item) => item.visible);
        const target = live.map(() => 0);
        for (let pass = 0; pass < 4; pass++) {
          for (let i = 0; i < live.length; i++) {
            for (let j = i + 1; j < live.length; j++) {
              const a = live[i];
              const b = live[j];
              if (Math.abs(a.x - b.x) >= a.half + b.half + GAP) continue;
              const dy = a.y + target[i] - (b.y + target[j]);
              const need = a.halfH + b.halfH + GAP - Math.abs(dy);
              if (need <= 0) continue;
              const dir = dy > 0 || (dy === 0 && i < j) ? 1 : -1;
              target[i] = gsap.utils.clamp(-MAX_PUSH, MAX_PUSH, target[i] + (dir * need) / 2);
              target[j] = gsap.utils.clamp(-MAX_PUSH, MAX_PUSH, target[j] - (dir * need) / 2);
            }
          }
        }
        live.forEach((item, i) => {
          item.push += (target[i] - item.push) * smoothing;
        });
      };

      const place = (smoothing = 1) => {
        for (const item of items) {
          const maxX = Math.max(0, width / 2 - item.half - 4);
          item.x = gsap.utils.clamp(-maxX, maxX, Math.cos(item.angle) * width * item.ring.rx);
          item.y = Math.sin(item.angle) * height * item.ring.ry;
        }
        resolveOverlaps(smoothing);
        for (const item of items) {
          const depth = (Math.sin(item.angle) + 1) / 2;
          gsap.set(item.el, {
            x: item.x,
            y: item.y + item.push,
            xPercent: -50,
            yPercent: -50,
            scale: 0.86 + depth * 0.14,
            autoAlpha: 0.6 + depth * 0.4,
            zIndex: depth > 0.42 ? 30 : 5,
          });
        }
      };

      measure();
      place();

      const onResize = () => {
        measure();
        place();
      };
      window.addEventListener('resize', onResize);

      if (prefersReducedMotion()) {
        return () => window.removeEventListener('resize', onResize);
      }

      let active = false;
      const trigger = ScrollTrigger.create({
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => {
          active = self.isActive;
        },
      });

      const tick = (_time: number, deltaMs: number) => {
        if (!active) return;
        const dt = Math.min(deltaMs, 64) / 1000;
        for (const item of items) item.angle += item.ring.speed * dt;
        place(0.15);
      };
      gsap.ticker.add(tick);

      root.querySelectorAll<HTMLElement>('[data-float]').forEach((el, i) => {
        gsap.to(el, { y: -10, duration: 2.6 + i * 0.5, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      });

      return () => {
        window.removeEventListener('resize', onResize);
        gsap.ticker.remove(tick);
        trigger.kill();
      };
    },
    { scope: stage, dependencies: deps },
  );
}
