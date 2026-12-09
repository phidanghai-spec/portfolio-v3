import { useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Check, Copy, FileDown, Github, Mail } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageProvider';
import { profile } from '../../content/site';
import { Magnetic } from '../motion/Magnetic';
import { prefersReducedMotion } from '../motion/reducedMotion';
import { buttonClasses } from '../ui/Button';

export function Contact() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const toast = useRef<HTMLDivElement>(null);

  const timerRef = useRef<number | null>(null);

  const showToast = () => {
    setCopied(true);
    if (toast.current) {
      gsap.killTweensOf(toast.current);
      if (!prefersReducedMotion()) {
        gsap.fromTo(
          toast.current,
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.45, ease: 'expo.out' },
        );
        gsap.to(toast.current, { autoAlpha: 0, y: 12, delay: 2.6, duration: 0.35, ease: 'power2.in' });
      } else {
        gsap.set(toast.current, { y: 0, autoAlpha: 1 });
        gsap.set(toast.current, { autoAlpha: 0, delay: 2.8 });
      }
    }
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 3000);
  };

  const copyEmail = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(profile.email);
      ok = true;
    } catch {
      try {
        const area = document.createElement('textarea');
        area.value = profile.email;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        ok = document.execCommand('copy');
        document.body.removeChild(area);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      showToast();
    } else {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" data-theme="dark" className="relative scroll-mt-14 overflow-hidden py-28 text-center md:py-40">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        data-parallax="140"
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-[40rem] max-w-[120vw] -translate-x-1/2 rounded-full bg-accent-700/25 blur-[120px]"
      />

      <div className="shell relative">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-500">
          {lang === 'vi' ? 'Liên hệ · Cơ hội hợp tác' : 'Contact · Opportunities'}
        </p>

        <h2
          data-split="chars"
          className="mt-4 pb-[0.08em] text-[clamp(2.75rem,8vw,6rem)] font-semibold leading-[1.14] tracking-[-0.045em] text-white"
        >
          {lang === 'vi' ? 'Cùng làm việc' : "Let's talk"}
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-[17px] leading-7 text-gray-400 md:text-[21px] md:leading-8">
          {lang === 'vi'
            ? 'Sẵn sàng trao đổi cho vị trí Fullstack, Backend hoặc QA Automation. Gửi email hoặc xem hồ sơ của tôi.'
            : 'Open for Fullstack, Backend, or QA Automation opportunities. Reach out directly or inspect my resume.'}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Magnetic>
            <a
              href={`mailto:${profile.email}`}
              className={buttonClasses({ size: 'lg', className: 'w-56' })}
            >
              <Mail className="h-4 w-4" aria-hidden />
              {lang === 'vi' ? 'Gửi email' : 'Send email'}
            </a>
          </Magnetic>

          <button
            type="button"
            onClick={copyEmail}
            className={buttonClasses({ variant: 'translucent', size: 'lg', className: 'w-56 cursor-pointer' })}
          >
            {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
            {copied
              ? lang === 'vi'
                ? 'Đã sao chép email'
                : 'Email copied'
              : lang === 'vi'
                ? 'Sao chép email'
                : 'Copy email'}
          </button>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-[15px]">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-accent-500 hover:underline hover:underline-offset-4"
          >
            <Github className="h-4 w-4" aria-hidden />
            {profile.githubHandle}
          </a>
          <a
            href={profile.cvUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-gray-300 transition-colors hover:text-white"
          >
            <FileDown className="h-4 w-4" aria-hidden />
            {lang === 'vi' ? 'Tải CV (PDF)' : 'Resume (PDF)'}
          </a>
        </div>
      </div>

      <div
        ref={toast}
        role="status"
        aria-live="polite"
        className="glass pointer-events-none fixed bottom-6 left-1/2 z-[110] -translate-x-1/2 rounded-full px-5 py-2.5 text-[13px] font-medium text-gray-900 opacity-0 shadow-apple-lg"
      >
        {copied ? `${profile.email} — ${lang === 'vi' ? 'đã sao chép' : 'copied'}` : ''}
      </div>
    </section>
  );
}
