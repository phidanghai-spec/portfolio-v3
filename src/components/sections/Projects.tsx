import { ArrowUpRight, Github } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageProvider';
import { projects } from '../../content/site';
import { TiltCard3D } from '../motion/TiltCard3D';
import { SectionHeading } from '../ui/SectionHeading';

export function Projects() {
  const { pick, lang } = useLanguage();

  return (
    <section id="projects" data-theme="light" className="scroll-mt-14 py-24 md:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow={`${projects.length} ${lang === 'vi' ? 'dự án tiêu biểu' : 'featured projects'}`}
          title={lang === 'vi' ? 'Dự án chọn lọc' : 'Selected work'}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => {
            const primaryHref = project.demo ?? project.code;
            const featured = i === 0;
            return (
              <article
                key={project.id}
                data-reveal
                className={`${
                  featured
                    ? 'md:col-span-2 lg:col-span-3'
                    : i === projects.length - 1 && projects.length % 2 === 0
                      ? 'md:col-span-2 lg:col-span-1'
                      : ''
                }`}
              >
                <TiltCard3D
                  maxRotateX={featured ? 3.5 : 5}
                  maxRotateY={featured ? 4 : 6}
                  lift={-5}
                  className={`surface group flex h-full flex-col overflow-hidden transition-shadow duration-500 ease-spring hover:shadow-apple-lg ${
                    featured ? 'md:flex-row' : ''
                  }`}
                >
                  <div
                    data-image-reveal
                    className={`relative overflow-hidden bg-[#0c1017] ${
                      featured ? 'aspect-[3/2] md:aspect-auto md:w-[58%]' : 'aspect-[3/2]'
                    }`}
                  >
                    <img
                      src={project.cover}
                      alt={pick(project.coverAlt)}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-spring group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className={`flex flex-1 flex-col p-6 md:p-8 ${featured ? 'md:justify-center' : ''}`}>
                    <div className="flex items-center justify-between text-[13px] text-fg-muted">
                      <span>{pick(project.role)}</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-3 text-[26px] font-semibold leading-tight tracking-[-0.03em] text-fg md:text-[32px]">
                      <a
                        href={primaryHref}
                        target="_blank"
                        rel="noreferrer"
                        className="after:absolute after:inset-0 after:content-['']"
                      >
                        {project.name}
                      </a>
                    </h3>

                    <p className="mt-3 max-w-md text-[15px] leading-6 text-fg-muted">{pick(project.summary)}</p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full bg-fill px-3 py-1 text-[12px] font-medium text-fg"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="relative z-10 mt-auto flex items-center gap-5 pt-6 text-[15px]">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-accent-text hover:underline hover:underline-offset-4"
                        >
                          {project.demoLabel ? pick(project.demoLabel) : lang === 'vi' ? 'Xem demo' : 'Live demo'}
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </a>
                      )}
                      <a
                        href={project.code}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-fg-muted transition-colors hover:text-fg"
                      >
                        <Github className="h-4 w-4" aria-hidden />
                        {lang === 'vi' ? 'Mã nguồn' : 'Code'}
                      </a>
                    </div>
                  </div>
                </TiltCard3D>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
