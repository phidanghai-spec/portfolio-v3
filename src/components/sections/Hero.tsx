import { useRef, type PointerEvent } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDown, GraduationCap, MapPin } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageProvider';
import { aboutKeywords, profile } from '../../content/site';
import { ORBIT_RINGS, useOrbit } from '../motion/useOrbit';
import { prefersFinePointer, prefersReducedMotion } from '../motion/reducedMotion';
import { useLenis } from '../motion/SmoothScroll';
import { buttonClasses } from '../ui/Button';

type Props = { ready: boolean };

export function Hero({ ready }: Props) {
  const { pick, lang } = useLanguage();
  const lenis = useLenis();
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const stage3d = useRef<HTMLDivElement>(null);
  const quickTilt = useRef<{ rx: (v: number) => void; ry: (v: number) => void } | null>(null);

  useOrbit(stage, [lang]);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !ready) return;
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('[data-hero-meta]', { y: 16, autoAlpha: 0, duration: 0.8 })
        .from('[data-hero-word]', { yPercent: 110, rotationX: -24, transformPerspective: 800, duration: 1.05, stagger: 0.08 }, '-=0.6')
        .from('[data-hero-sub] > *', { y: 24, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, '-=0.7')
        .from('[data-hero-portrait]', { y: 36, autoAlpha: 0, scale: 0.94, duration: 1.35 }, 0.18)
        .from('[data-hero-glow]', { autoAlpha: 0, scale: 0.85, duration: 1.6, ease: 'power2.out' }, 0);

      if (prefersFinePointer() && stage3d.current) {
        gsap.set(stage3d.current, { transformPerspective: 1100, transformStyle: 'preserve-3d' });
        quickTilt.current = {
          rx: gsap.quickTo(stage3d.current, 'rotateX', { duration: 0.65, ease: 'power3.out' }),
          ry: gsap.quickTo(stage3d.current, 'rotateY', { duration: 0.65, ease: 'power3.out' }),
        };
      }
      return () => {
        quickTilt.current = null;
      };
    },
    { scope: root, dependencies: [ready, lang] },
  );

  const onHeroMove = (e: PointerEvent<HTMLElement>) => {
    if (!quickTilt.current || !root.current) return;
    const rect = root.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    quickTilt.current.rx(-ny * 5.5);
    quickTilt.current.ry(nx * 6.5);
  };

  const onHeroLeave = () => {
    if (stage3d.current && !prefersReducedMotion() && prefersFinePointer()) {
      gsap.to(stage3d.current, { rotateX: 0, rotateY: 0, duration: 0.9, ease: 'expo.out' });
    }
  };

  const scrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!lenis) return;
    e.preventDefault();
    lenis.scrollTo('#projects', { offset: -64, duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
  };

  const words = pick(profile.name).split(' ');

  return (
    <section
      ref={root}
      data-theme="dark"
      onPointerMove={onHeroMove}
      onPointerLeave={onHeroLeave}
      className="relative flex min-h-[calc(100svh-4.25rem)] items-center overflow-hidden pb-8 pt-20 md:pb-10 md:pt-24"
    >
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        data-hero-glow
        className="pointer-events-none absolute right-[-10%] top-20 h-[26rem] w-[42rem] max-w-[120vw] rounded-full bg-accent-700/25 blur-[130px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-[18%] bottom-0 h-56 w-[28rem] rounded-full bg-[#2fc5e0]/10 blur-[110px]"
      />

      <div className="shell relative grid w-full items-center gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <p
            data-hero-meta
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] py-1.5 pl-2 pr-3 text-[13px] text-gray-300 backdrop-blur"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-700 text-white">
              <MapPin className="h-3 w-3" aria-hidden />
            </span>
            Portfolio {new Date().getFullYear()} · {pick(profile.location)}
          </p>

          <h1 className="mt-6 text-balance font-display text-[clamp(2.5rem,6.5vw,5.25rem)] font-semibold leading-[1.08] tracking-[-0.045em]">
            {words.map((word) => (
              <span key={`${lang}-${word}`} className="-mb-[0.14em] inline-block overflow-hidden pr-[0.22em] last:pr-0">
                <span data-hero-word className="text-hero inline-block pb-[0.18em]">
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <div data-hero-sub className="mt-5 max-w-xl max-lg:mx-auto">
            <p className="text-gradient inline-block text-[21px] font-semibold tracking-[-0.02em] md:text-[28px]">
              {pick(profile.role)}
            </p>
            <p className="mt-3.5 text-pretty text-[16px] leading-7 text-gray-400 md:text-[18px] md:leading-8">
              {pick(profile.tagline)}
            </p>

            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="#projects"
                onClick={scrollToProjects}
                className={buttonClasses({ variant: 'inverse', size: 'lg', className: 'w-52' })}
              >
                {lang === 'vi' ? 'Xem dự án' : 'View work'}
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-300 ease-apple group-hover:translate-y-0.5"
                  aria-hidden
                />
              </a>
              <a href={`mailto:${profile.email}`} className={buttonClasses({ size: 'lg', className: 'w-52' })}>
                {lang === 'vi' ? 'Gửi email' : 'Email me'}
              </a>
            </div>

            <p className="mt-4 text-[15px] text-gray-500">{profile.email}</p>
          </div>
        </div>

        <div id="about" data-hero-portrait className="scroll-mt-20 perspective-stage">
          <h2 className="sr-only">{lang === 'vi' ? 'Tôi là ai' : 'Who I am'}</h2>
          <div ref={stage3d} className="will-change-transform" style={{ transformStyle: 'preserve-3d' }}>
            <div
              ref={stage}
              className="relative mx-auto h-[26rem] w-full max-w-2xl sm:h-[30rem] lg:h-[min(36rem,calc(100svh-12rem))]"
            >
              {ORBIT_RINGS.map((ring, i) => (
                <div
                  key={i}
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed border-white/15"
                  style={{ width: `${ring.rx * 200}%`, height: `${ring.ry * 200}%` }}
                />
              ))}

              {/* Ambient slowly rotating sapphire-teal halo ring behind portrait disc */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 z-[8] h-[14.75rem] w-[14.75rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-xl sm:h-[17.75rem] sm:w-[17.75rem] lg:h-[20.75rem] lg:w-[20.75rem]"
                style={{ transform: 'translateZ(-18px)' }}
              >
                <div className="orbit-halo h-full w-full rounded-full" />
              </div>

              {/* Circular sapphire disc with color-graded portrait inside */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[13.5rem] w-[13.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-accent-500/70 via-accent-800/45 to-gray-950 p-[3px] ring-1 ring-white/15 shadow-apple-lg sm:h-[16.5rem] sm:w-[16.5rem] lg:h-[19.5rem] lg:w-[19.5rem]"
                style={{ transform: 'translateZ(20px)' }}
              >
                <div className="h-full w-full overflow-hidden rounded-full bg-[#070d18]">
                  <picture>
                    <source srcSet="/images/portrait.webp" type="image/webp" />
                    <img
                      src={profile.portrait}
                      alt={lang === 'vi' ? `Ảnh chân dung ${profile.shortName}` : `Portrait of ${profile.shortName}`}
                      width={800}
                      height={800}
                      className="h-full w-full object-cover object-center"
                    />
                  </picture>
                </div>
              </div>

              <ul aria-label={lang === 'vi' ? 'Từ khoá' : 'Keywords'} className="contents">
                {aboutKeywords.map((keyword, i) => (
                  <li
                    key={keyword.en}
                    data-orbit
                    data-ring={i % 2}
                    data-angle={(i * 360) / aboutKeywords.length}
                    className="absolute left-1/2 top-1/2 inline-flex items-center whitespace-nowrap rounded-full border border-white/15 bg-gray-950/85 px-2.5 py-1 text-[11px] font-medium text-white shadow-apple backdrop-blur-xl sm:px-3 sm:py-1.5 sm:text-[12px] md:px-3.5 md:text-[13px]"
                  >
                    {keyword.icon === 'graduation' ? (
                      <GraduationCap aria-hidden className="mr-1.5 h-4 w-4 text-accent-500" />
                    ) : (
                      <span aria-hidden className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent-500" />
                    )}
                    {pick(keyword)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
