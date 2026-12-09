import type { ReactNode } from 'react';

type Props = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  align?: 'center' | 'left';
};

export function SectionHeading({ eyebrow, title, children, align = 'center' }: Props) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-text">{eyebrow}</p>
      <h2
        data-split="chars"
        className="mt-3 text-balance pb-[0.08em] text-[34px] font-semibold leading-[1.15] tracking-[-0.03em] text-fg md:text-[48px]"
      >
        {title}
      </h2>
      {children && <p className="mt-4 text-pretty text-[17px] leading-7 text-fg-muted">{children}</p>}
    </div>
  );
}
