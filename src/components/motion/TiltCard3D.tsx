import { useRef, type PointerEvent, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { prefersFinePointer, prefersReducedMotion } from './reducedMotion';

type Props = {
  children: ReactNode;
  className?: string;
  maxRotateX?: number;
  maxRotateY?: number;
  lift?: number;
};

export function TiltCard3D({
  children,
  className = '',
  maxRotateX = 5.5,
  maxRotateY = 6.5,
  lift = -5,
}: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const quick = useRef<{
    rx: (v: number) => void;
    ry: (v: number) => void;
    y: (v: number) => void;
  } | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !prefersFinePointer()) return;
      const el = cardRef.current;
      if (!el) return;

      gsap.set(el, { transformPerspective: 1100, transformStyle: 'preserve-3d' });
      quick.current = {
        rx: gsap.quickTo(el, 'rotateX', { duration: 0.45, ease: 'power3.out' }),
        ry: gsap.quickTo(el, 'rotateY', { duration: 0.45, ease: 'power3.out' }),
        y: gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' }),
      };

      return () => {
        quick.current = null;
      };
    },
    { scope: cardRef },
  );

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!quick.current || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const nx = (px - 0.5) * 2;
    const ny = (py - 0.5) * 2;

    quick.current.rx(-ny * maxRotateX);
    quick.current.ry(nx * maxRotateY);
    quick.current.y(lift);

    if (sheenRef.current) {
      sheenRef.current.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      sheenRef.current.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      sheenRef.current.style.opacity = '1';
    }
  };

  const onPointerLeave = () => {
    if (cardRef.current && !prefersReducedMotion() && prefersFinePointer()) {
      gsap.to(cardRef.current, {
        rotateX: 0,
        rotateY: 0,
        y: 0,
        duration: 0.75,
        ease: 'expo.out',
      });
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`relative will-change-transform ${className}`.trim()}
    >
      {children}
      <div
        ref={sheenRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgb(41 151 255 / 0.08), transparent 65%)',
        }}
      />
    </div>
  );
}
