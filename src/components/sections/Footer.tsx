import type { MouseEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageProvider';
import { profile } from '../../content/site';
import { useLenis } from '../motion/SmoothScroll';

export function Footer() {
  const { lang, pick } = useLanguage();
  const lenis = useLenis();
  const year = new Date().getFullYear();
  const link = 'text-[12px] text-fg-muted transition-colors duration-200 ease-apple hover:text-fg';

  const scrollTop = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!lenis) return;
    e.preventDefault();
    lenis.scrollTo(0, { duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4) });
  };

  return (
    <footer data-theme="light" className="border-t border-line py-8">
      <div className="shell flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] text-fg-muted">
          © {year} {pick(profile.name)}
        </p>

        <div className="flex items-center gap-6">
          <a href={profile.github} target="_blank" rel="noreferrer" className={link}>
            GitHub
          </a>
          <a href={profile.cvUrl} target="_blank" rel="noreferrer" className={link}>
            CV (PDF)
          </a>
          <a href={`mailto:${profile.email}`} className={link}>
            Email
          </a>
          <a href="#top" onClick={scrollTop} className={`inline-flex items-center gap-1 ${link}`}>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden />
            {lang === 'vi' ? 'Lên đầu' : 'Top'}
          </a>
        </div>
      </div>
    </footer>
  );
}
