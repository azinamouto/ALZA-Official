import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="relative pt-18 border-b border-(--border) bg-white dark:bg-[#08080A]">
      <div className="absolute inset-0 cosmic-grid opacity-55 pointer-events-none" />
      <Reveal className="wrap relative grid gap-5 py-10 sm:py-14 lg:py-17 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-14">
        <h1 className="type-h1 text-balance">{title}</h1>
        <div className="copy max-w-xl sm:text-lg">{children}</div>
      </Reveal>
    </header>
  );
}

export function TextLink({ children, onClick, detail = false }: {
  children: ReactNode; onClick: () => void; detail?: boolean;
}) {
  const Icon = detail ? ArrowUpRight : ArrowRight;
  return (
    <button type="button" className="text-link group" onClick={onClick}>
      {children}
      <Icon aria-hidden="true" size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Reveal className="mb-6 sm:mb-9 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <h2 className="type-h2 text-balance">{title}</h2>
      {children}
    </Reveal>
  );
}
