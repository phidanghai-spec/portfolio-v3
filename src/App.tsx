import { useCallback, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LanguageProvider, useLanguage, type Lang } from './i18n/LanguageProvider';
import { SmoothScroll } from './components/motion/SmoothScroll';
import { useScrollFx } from './components/motion/useScrollFx';
import { prefersReducedMotion } from './components/motion/reducedMotion';
import { Preloader } from './components/sections/Preloader';
import { Header } from './components/sections/Header';
import { Hero } from './components/sections/Hero';
import { Marquee } from './components/sections/Marquee';
import { Stack } from './components/sections/Stack';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';

function PortfolioShell() {
  const { lang, setLang } = useLanguage();
  const [ready, setReady] = useState(false);
  const page = useRef<HTMLElement>(null);

  const handleDone = useCallback(() => {
    setReady(true);
  }, []);

  useScrollFx(page, [lang]);

  const handleSelectLang = useCallback(
    (next: Lang) => {
      if (next === lang) return;
      if (prefersReducedMotion() || !page.current) {
        setLang(next);
        return;
      }

      gsap.to(page.current, {
        autoAlpha: 0,
        y: 8,
        duration: 0.16,
        ease: 'power2.in',
        onComplete: () => {
          setLang(next);
          requestAnimationFrame(() => {
            if (!page.current) return;
            gsap.fromTo(
              page.current,
              { autoAlpha: 0, y: 10 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.32,
                ease: 'expo.out',
                clearProps: 'opacity,visibility,transform',
                onComplete: () => ScrollTrigger.refresh(),
              },
            );
          });
        },
      });
    },
    [lang, setLang],
  );

  return (
    <SmoothScroll>
      <Preloader onDone={handleDone} />
      <Header onSelectLang={handleSelectLang} />
      <main id="top" ref={page} key={lang}>
        <Hero ready={ready} />
        <Marquee lang={lang} />
        <Stack />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}
