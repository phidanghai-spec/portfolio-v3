import type { ReactNode } from 'react';

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full bg-fill px-3 py-1 text-[13px] font-medium text-fg">
      {children}
    </span>
  );
}
