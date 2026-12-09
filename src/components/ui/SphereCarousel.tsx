import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { prefersReducedMotion } from '../motion/reducedMotion';

export type SphereItem = { src: string; alt: string; title: string; subtitle?: string };

type Props = {
  items: SphereItem[];
  stageClassName?: string;
  spin?: number;
  ariaLabel: string;
  previousLabel?: string;
  nextLabel?: string;
};

type Vec = [number, number, number];
type Mat = [number, number, number, number, number, number, number, number, number];

const IDENTITY: Mat = [1, 0, 0, 0, 1, 0, 0, 0, 1];
const DRAG_THRESHOLD = 5;
const RAD = Math.PI / 180;

const mul = (a: Mat, b: Mat): Mat => [
  a[0] * b[0] + a[1] * b[3] + a[2] * b[6], a[0] * b[1] + a[1] * b[4] + a[2] * b[7], a[0] * b[2] + a[1] * b[5] + a[2] * b[8],
  a[3] * b[0] + a[4] * b[3] + a[5] * b[6], a[3] * b[1] + a[4] * b[4] + a[5] * b[7], a[3] * b[2] + a[4] * b[5] + a[5] * b[8],
  a[6] * b[0] + a[7] * b[3] + a[8] * b[6], a[6] * b[1] + a[7] * b[4] + a[8] * b[7], a[6] * b[2] + a[7] * b[5] + a[8] * b[8],
];

const apply = (m: Mat, v: Vec): Vec => [
  m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
  m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
  m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
];

const axisAngle = (axis: Vec, angle: number): Mat => {
  const [x, y, z] = axis;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const t = 1 - c;
  return [
    t * x * x + c, t * x * y - s * z, t * x * z + s * y,
    t * x * y + s * z, t * y * y + c, t * y * z - s * x,
    t * x * z - s * y, t * y * z + s * x, t * z * z + c,
  ];
};

const orthonormalize = (m: Mat): Mat => {
  const norm = (v: Vec): Vec => {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  };
  const r0 = norm([m[0], m[1], m[2]]);
  const dot = r0[0] * m[3] + r0[1] * m[4] + r0[2] * m[5];
  const r1 = norm([m[3] - dot * r0[0], m[4] - dot * r0[1], m[5] - dot * r0[2]]);
  const r2: Vec = [r0[1] * r1[2] - r0[2] * r1[1], r0[2] * r1[0] - r0[0] * r1[2], r0[0] * r1[1] - r0[1] * r1[0]];
  return [...r0, ...r1, ...r2];
};

const spherePoints = (n: number): Vec[] =>
  Array.from({ length: n }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    const phi = i * Math.PI * (3 - Math.sqrt(5));
    return [Math.cos(phi) * r, y, Math.sin(phi) * r] as Vec;
  });

export function SphereCarousel({
  items,
  stageClassName = 'h-[460px]',
  spin = 8,
  ariaLabel,
  previousLabel = 'Previous',
  nextLabel = 'Next',
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const points = useRef(spherePoints(items.length));
  const wake = useRef<() => void>(() => {});
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  const state = useRef({
    m: IDENTITY as Mat,
    vx: 0,
    vy: 0,
    press: null as null | { id: number; x: number; y: number; lastX: number; lastY: number; lastT: number; moved: boolean },
    dragging: false,
    hover: false,
    focus: null as number | null,
    hold: 0,
    suppressClick: false,
    radius: 200,
    last: 0,
  });

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return undefined;
    const s = state.current;
    const reduced = prefersReducedMotion();
    let raf = 0;
    let visible = true;
    let frames = 0;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      s.radius = Math.max(90, Math.min(rect.width * 0.34, rect.height * 0.36));
    };

    const render = () => {
      const R = s.radius;
      const P = R * 3.2;
      const size = Math.max(84, Math.min(R * 0.62, 150));
      let front = 0;
      let frontZ = -2;

      const projected = points.current.map((p) => {
        const [x, y, z] = apply(s.m, p);
        return { x, y, z };
      });

      projected.forEach((pt, i) => {
        if (pt.z > frontZ) {
          frontZ = pt.z;
          front = i;
        }
      });

      projected.forEach(({ x, y, z }, i) => {
        const card = cards.current[i];
        if (!card) return;
        const k = P / (P - z * R);
        const depth = (z + 1) / 2;
        const scale = k * (0.62 + 0.38 * depth);
        const rotY = (x * 26).toFixed(2);
        const rotX = (-y * 22).toFixed(2);
        card.style.transform = `translate3d(${(x * R * k).toFixed(2)}px, ${(y * R * k).toFixed(2)}px, 0) translate(-50%, -50%) rotateY(${rotY}deg) rotateX(${rotX}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = String(0.25 + 0.75 * depth ** 1.2);
        card.style.zIndex = String(Math.round(z * 100) + 100);
        card.style.width = `${size}px`;
        card.style.height = `${size}px`;
        card.style.pointerEvents = z < -0.15 ? 'none' : 'auto';
        const img = card.firstElementChild as HTMLElement | null;
        if (img) {
          img.style.boxShadow =
            i === front
              ? '0 22px 48px -10px rgb(0 113 227 / 0.36), 0 0 0 1px rgb(41 151 255 / 0.45)'
              : '0 18px 40px -12px rgb(4 7 13 / 0.35)';
        }
      });

      if (front !== activeRef.current) {
        activeRef.current = front;
        setActive(front);
      }
    };

    const step = (now: number) => {
      raf = 0;
      const dt = s.last ? Math.min((now - s.last) / 1000, 0.05) : 1 / 60;
      s.last = now;
      let busy = false;

      if (s.focus !== null && !s.dragging) {
        const v = apply(s.m, points.current[s.focus]);
        const angle = Math.acos(Math.min(1, Math.max(-1, v[2])));
        if (angle < 0.003) s.focus = null;
        else {
          let axis: Vec = [v[1], -v[0], 0];
          const len = Math.hypot(axis[0], axis[1]);
          axis = len < 1e-6 ? [0, 1, 0] : [axis[0] / len, axis[1] / len, 0];
          s.m = mul(axisAngle(axis, angle * (1 - Math.exp(-dt * 7))), s.m);
          s.vx = 0;
          s.vy = 0;
          busy = true;
        }
      } else if (!s.dragging) {
        const idle = !reduced && !s.hover && now > s.hold;
        const targetVx = idle ? spin * RAD : 0;
        const ease = 1 - Math.exp(-dt / 0.6);
        s.vx += (targetVx - s.vx) * ease;
        s.vy += (0 - s.vy) * ease;
        if (Math.abs(s.vx) > 0.0005 || Math.abs(s.vy) > 0.0005) {
          s.m = mul(mul(axisAngle([0, 1, 0], s.vx * dt), axisAngle([1, 0, 0], s.vy * dt)), s.m);
          busy = true;
        }
        if (idle) busy = true;
      } else busy = true;

      if (++frames % 90 === 0) s.m = orthonormalize(s.m);
      render();
      if (busy && visible && !document.hidden) raf = requestAnimationFrame(step);
      else s.last = 0;
    };

    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(step);
    };
    wake.current = start;

    const resize = new ResizeObserver(() => {
      measure();
      render();
    });
    resize.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(el);
    const onVisibility = () => (document.hidden ? undefined : start());
    document.addEventListener('visibilitychange', onVisibility);

    measure();
    render();
    start();

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [spin]);

  useEffect(() => {
    wake.current();
  });

  const onPointerDown = (event: PointerEvent) => {
    const s = state.current;
    s.suppressClick = false;
    if (event.button !== 0) return;
    s.press = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      lastX: event.clientX,
      lastY: event.clientY,
      lastT: performance.now(),
      moved: false,
    };
  };

  const onPointerMove = (event: PointerEvent) => {
    const s = state.current;
    if (event.pointerType === 'mouse') s.hover = true;
    const press = s.press;
    if (!press || press.id !== event.pointerId) return;

    if (!press.moved) {
      if (Math.hypot(event.clientX - press.x, event.clientY - press.y) < DRAG_THRESHOLD) return;
      press.moved = true;
      s.dragging = true;
      s.focus = null;
      try {
        root.current?.setPointerCapture(event.pointerId);
      } catch {
        /* pointer already released */
      }
    }

    const dx = event.clientX - press.lastX;
    const dy = event.clientY - press.lastY;
    const now = performance.now();
    const dt = Math.max((now - press.lastT) / 1000, 0.001);
    const perPixel = 1 / s.radius;
    s.m = mul(mul(axisAngle([0, 1, 0], dx * perPixel), axisAngle([1, 0, 0], -dy * perPixel)), s.m);
    s.vx = (dx * perPixel) / dt;
    s.vy = (-dy * perPixel) / dt;
    press.lastX = event.clientX;
    press.lastY = event.clientY;
    press.lastT = now;
    wake.current();
  };

  const onPointerUp = (event: PointerEvent) => {
    const s = state.current;
    const press = s.press;
    if (!press || press.id !== event.pointerId) return;
    s.press = null;
    if (!press.moved) return;
    s.dragging = false;
    s.suppressClick = true;
    if (performance.now() - press.lastT > 90) {
      s.vx = 0;
      s.vy = 0;
    }
    const cap = 7;
    s.vx = Math.max(-cap, Math.min(cap, s.vx));
    s.vy = Math.max(-cap, Math.min(cap, s.vy));
    s.hold = performance.now() + 1800;
    wake.current();
  };

  const focus = (index: number) => {
    const s = state.current;
    s.focus = index;
    s.hold = performance.now() + 2800;
    wake.current();
  };

  const onClick = (event: React.MouseEvent) => {
    const s = state.current;
    if (s.suppressClick) {
      s.suppressClick = false;
      return;
    }
    const card = (event.target as HTMLElement).closest<HTMLElement>('[data-sphere-index]');
    if (card) focus(Number(card.dataset.sphereIndex));
  };

  const stepBy = (delta: number) => focus((activeRef.current + delta + items.length) % items.length);

  const onKeyDown = (event: KeyboardEvent) => {
    const delta =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? 1
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? -1
          : 0;
    if (!delta) return;
    event.preventDefault();
    stepBy(delta);
  };

  const current = items[active] ?? items[0];

  return (
    <div
      ref={root}
      className="relative mx-auto w-full max-w-5xl cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') state.current.hover = true;
      }}
      onPointerLeave={() => {
        state.current.hover = false;
        wake.current();
      }}
      onClick={onClick}
      onKeyDown={onKeyDown}
    >
      <div ref={stage} className={`relative ${stageClassName}`} style={{ perspective: '1000px' }}>
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(0_113_227/0.09),transparent)]"
        />
        <div className="absolute left-1/2 top-1/2 h-0 w-0" style={{ transformStyle: 'preserve-3d' }}>
          {items.map((item, index) => (
            <figure
              key={item.title}
              ref={(el) => {
                cards.current[index] = el;
              }}
              data-sphere-index={index}
              className="absolute left-0 top-0 m-0 will-change-transform"
              aria-label={`${item.title}, ${index + 1} / ${items.length}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                draggable={false}
                className="h-full w-full rounded-[22%] object-cover transition-shadow duration-300"
              />
            </figure>
          ))}
        </div>

        {([-1, 1] as const).map((delta) => (
          <button
            key={delta}
            type="button"
            aria-label={delta === 1 ? nextLabel : previousLabel}
            onPointerDown={(event) => event.stopPropagation()}
            onClick={(event) => {
              event.stopPropagation();
              stepBy(delta);
            }}
            className={`absolute top-1/2 z-[400] flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-fg shadow-apple ring-1 ring-black/[0.08] transition duration-200 ease-apple hover:scale-105 hover:bg-gray-100 active:scale-95 ${
              delta === 1 ? 'right-0 md:right-6' : 'left-0 md:left-6'
            }`}
          >
            {delta === 1 ? <ChevronRight className="h-5 w-5" aria-hidden /> : <ChevronLeft className="h-5 w-5" aria-hidden />}
          </button>
        ))}
      </div>

      <div key={active} className="pointer-events-none relative z-[300] mt-2 text-center transition-opacity duration-300" aria-hidden>
        <p className="text-[18px] font-semibold tracking-[-0.01em] text-fg">{current.title}</p>
        {current.subtitle && <p className="text-[14px] text-fg-muted">{current.subtitle}</p>}
        <p className="mt-1 text-[12px] tabular-nums text-fg-muted/70">
          {String(active + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </p>
      </div>
      <p className="sr-only" aria-live="polite">{`${current.title}, ${active + 1} / ${items.length}`}</p>
    </div>
  );
}
