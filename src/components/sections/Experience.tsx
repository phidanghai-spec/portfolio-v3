import { useLanguage } from '../../i18n/LanguageProvider';
import { engineeringStats, experience } from '../../content/site';
import { TiltCard3D } from '../motion/TiltCard3D';

const WAVE = { width: 1000, height: 640 };
const waveNodes = [
  { x: 200, y: 410 },
  { x: 500, y: 290 },
  { x: 800, y: 150 },
];
const wavePath = (() => {
  const points = [{ x: 0, y: 430 }, ...waveNodes, { x: 1000, y: 110 }];
  return points.reduce((d, point, i) => {
    if (i === 0) return `M${point.x},${point.y}`;
    const prev = points[i - 1];
    const dx = (point.x - prev.x) / 2;
    return `${d} C${prev.x + dx},${prev.y} ${point.x - dx},${point.y} ${point.x},${point.y}`;
  }, '');
})();

type Milestone = { key: string; title: string; body: string };
type Heading = { eyebrow: string; title: string; role: string; period: string; detail: string };

function WorkWave({ milestones, heading }: { milestones: Milestone[]; heading: Heading }) {
  return (
    <section aria-labelledby="journey-work" className="mx-auto mt-14 max-w-6xl md:mt-20">
      <div className="relative">
        <div className="lg:absolute lg:left-0 lg:top-0 lg:z-10 lg:max-w-[32%]" data-reveal data-reveal-desktop>
          <p className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-accent-text">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-700" />
            {heading.eyebrow}
          </p>
          <h3
            id="journey-work"
            className="mt-3 text-balance text-[30px] font-semibold leading-[1.2] tracking-[-0.035em] text-fg md:text-[40px]"
          >
            {heading.title}
          </h3>
          <p className="mt-2 text-[15px] font-medium leading-6 text-accent-text">{heading.role}</p>
          <p className="text-[13px] leading-5 text-fg-muted">{heading.period}</p>
          <p className="mt-3 text-[14px] leading-[22px] text-fg-muted">{heading.detail}</p>
        </div>

        <div className="lg:aspect-[1000/640]">
          <svg
            aria-hidden
            viewBox={`0 0 ${WAVE.width} ${WAVE.height}`}
            className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block"
          >
            <path d={wavePath} fill="none" stroke="#e4e9f2" strokeWidth="3" strokeLinecap="round" />
            <path
              data-draw
              d={wavePath}
              fill="none"
              stroke="#0071e3"
              strokeWidth="3"
              pathLength={1}
              strokeDasharray={1}
            />
          </svg>

          <ol className="relative ml-3 mt-10 border-l border-line lg:static lg:m-0 lg:border-0">
            {milestones.map((item, index) => {
              const node = waveNodes[index];
              return (
                <li
                  key={item.key}
                  className="relative pb-10 pl-8 last:pb-0 lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:p-0 lg:last:pb-0"
                  style={
                    { '--x': `${node.x / 10}%`, '--y': `${(node.y / WAVE.height) * 100}%` } as React.CSSProperties
                  }
                >
                  <span
                    aria-hidden
                    data-wave-dot={index}
                    className="absolute left-0 top-1 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-gray-300 shadow-[0_0_0_4px_#fff,0_2px_8px_rgb(0_0_0/0.18)] lg:top-0 lg:h-[18px] lg:w-[18px] lg:-translate-y-1/2"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-0 top-0 select-none text-[64px] font-semibold leading-none tracking-[-0.05em] text-gray-200 lg:left-0 lg:right-auto lg:top-[-60px] lg:-translate-x-1/2 lg:text-[40px] lg:text-gray-300"
                  >
                    {index + 1}
                  </span>
                  <div
                    data-reveal
                    data-reveal-desktop
                    className="relative pr-12 lg:absolute lg:left-0 lg:top-9 lg:-ml-[130px] lg:w-[260px] lg:pr-0 lg:text-center"
                  >
                    <h4 className="text-[18px] font-semibold leading-tight tracking-[-0.02em] text-fg md:text-[20px]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-[14px] leading-[22px] text-fg-muted">{item.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  const { pick, lang } = useLanguage();
  const job = experience[0];
  const milestones: Milestone[] = job.milestones.map((m) => ({
    key: m.key,
    title: pick(m.label),
    body: pick(m.body),
  }));

  return (
    <section id="experience" data-theme="white" className="section-glow-top scroll-mt-14 py-24 md:py-32">
      <div className="shell">
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-fg">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-700" />
            {lang === 'vi' ? 'Hành trình kỹ thuật' : 'Engineering Journey'}
          </p>
          <h2
            data-reveal
            className="mt-3 text-balance pb-[0.06em] text-[40px] font-semibold leading-[1.15] tracking-[-0.04em] text-fg md:text-[64px]"
          >
            {lang === 'vi' ? 'Kinh nghiệm & Nền tảng' : 'Experience & Discipline'}
          </h2>
          <p className="mt-3 text-pretty text-[17px] leading-7 text-fg-muted">
            {lang === 'vi'
              ? 'Từ bài toán học thuật đến hệ thống phân tán và kiểm thử tự động.'
              : 'From core design patterns to distributed systems and deterministic QA.'}
          </p>
        </div>

        <WorkWave
          milestones={milestones}
          heading={{
            eyebrow: pick(job.location),
            title: job.company,
            role: pick(job.role),
            period: pick(job.period),
            detail: pick(job.detail),
          }}
        />

        <div className="mx-auto mt-20 max-w-6xl">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringStats.map((item) => (
              <li key={item.label.en} data-reveal data-count={item.value}>
                <TiltCard3D
                  maxRotateX={5}
                  maxRotateY={6}
                  lift={-4}
                  className="h-full rounded-[1.5rem] border border-line bg-gray-50 p-6 transition-colors duration-300 ease-apple hover:bg-gray-100"
                >
                  <p className="font-display text-[36px] font-semibold leading-none tracking-[-0.03em] text-fg md:text-[42px]">
                    <span data-count-value>{item.value}</span>
                    <span className="text-accent-text">{item.suffix}</span>
                  </p>
                  <p className="mt-3 text-[15px] font-semibold text-fg">{pick(item.label)}</p>
                  <p className="mt-1 text-[13px] text-fg-muted">{pick(item.detail)}</p>
                </TiltCard3D>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
