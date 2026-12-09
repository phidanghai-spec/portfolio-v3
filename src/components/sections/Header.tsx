import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage, type Lang } from '../../i18n/LanguageProvider';
import { profile } from '../../content/site';
import { useLenis } from '../motion/SmoothScroll';
import { Logo } from '../ui/Logo';

const links = [
  { href: '#about', id: 'about', vi: 'Giới thiệu', en: 'About' },
  { href: '#stack', id: 'stack', vi: 'Công nghệ', en: 'Stack' },
  { href: '#projects', id: 'projects', vi: 'Dự án', en: 'Work' },
  { href: '#experience', id: 'experience', vi: 'Kinh nghiệm', en: 'Experience' },
  { href: '#contact', id: 'contact', vi: 'Liên hệ', en: 'Contact' },
];

type Props = {
  onSelectLang?: (next: Lang) => void;
};

export function Header({ onSelectLang }: Props) {
  const { lang, setLang, pick } = useLanguage();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [lightHeader, setLightHeader] = useState(false);
  const [activeId, setActiveId] = useState('about');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sync = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0);

      // Inspect which themed section sits directly under the 56px header
      const probeY = 64;
      const themed = Array.from(document.querySelectorAll<HTMLElement>('main section[data-theme]'));
      let overLight = false;
      for (const sec of themed) {
        const r = sec.getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= probeY) {
          overLight = sec.dataset.theme !== 'dark';
          break;
        }
      }
      setLightHeader(overLight);

      // Determine active anchor section
      let current = 'about';
      for (const item of links) {
        const target = document.getElementById(item.id);
        if (!target) continue;
        if (target.getBoundingClientRect().top <= 160) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync, { passive: true });
    sync();
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [lang]);

  const handleAnchor = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!lenis) return;
    e.preventDefault();
    lenis.scrollTo(href, {
      offset: href === '#top' ? 0 : -64,
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
  };

  const handleLangClick = (code: Lang) => {
    if (onSelectLang) onSelectLang(code);
    else setLang(code);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] border-b transition-all duration-300 ease-apple ${
        lightHeader
          ? 'glass-nav-light border-black/[0.08] text-gray-900'
          : `glass-nav-dark text-white ${scrolled ? 'border-white/10' : 'border-transparent'}`
      }`}
    >
      <div className="shell flex h-14 items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => handleAnchor(e, '#top')}
          className={`flex items-center gap-2.5 transition-colors duration-300 ${
            lightHeader ? 'text-[#1d1d1f]' : 'text-white'
          }`}
        >
          <Logo className={`h-5 w-5 ${lightHeader ? 'text-accent-700' : 'text-accent-500'}`} />
          <span className="text-[15px] font-semibold tracking-[-0.01em]">{pick(profile.name)}</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1.5 md:flex">
          {links.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleAnchor(e, link.href)}
                className={`rounded-full px-3 py-1 text-[13px] transition-all duration-200 ease-apple ${
                  lightHeader
                    ? isActive
                      ? 'bg-black/[0.06] font-medium text-[#1d1d1f]'
                      : 'text-gray-600 hover:text-[#1d1d1f]'
                    : isActive
                      ? 'bg-white/[0.12] font-medium text-white'
                      : 'text-gray-300 hover:text-white'
                }`}
              >
                {pick(link)}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className={`flex items-center rounded-full p-0.5 text-[12px] transition-colors duration-300 ${
              lightHeader ? 'bg-black/[0.06]' : 'bg-white/10'
            }`}
            role="group"
            aria-label="Language"
          >
            {(['vi', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => handleLangClick(code)}
                aria-pressed={lang === code}
                className={`cursor-pointer rounded-full px-2.5 py-1 font-medium uppercase transition duration-200 ease-apple ${
                  lang === code
                    ? lightHeader
                      ? 'bg-[#1d1d1f] text-white shadow-sm'
                      : 'bg-white text-gray-950 shadow-sm'
                    : lightHeader
                      ? 'text-gray-600 hover:text-[#1d1d1f]'
                      : 'text-gray-300 hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <span className="hidden sm:contents">
            <a
              href={`mailto:${profile.email}`}
              className={`group inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition duration-200 ease-apple active:scale-[0.98] ${
                lightHeader
                  ? 'bg-[#1d1d1f] text-white hover:bg-gray-800'
                  : 'bg-white/[0.12] text-white hover:bg-white/[0.2]'
              }`}
            >
              {lang === 'vi' ? 'Liên hệ' : 'Hire me'}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </a>
          </span>
        </div>
      </div>

      {/* Subtle Apple Blue -> Teal scroll progress indicator */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-accent-700 via-accent-500 to-[#2fc5e0] transition-transform duration-75"
        style={{ transform: `scaleX(${progress.toFixed(4)})` }}
      />
    </header>
  );
}
