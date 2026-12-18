import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PROCESS_STAGES } from '../../data/companyData';
import { NavigationProps } from '../../types';
import { Reveal } from '../common/MotionPrimitives';
import { SectionHeading, TextLink } from '../common/Editorial';

export function HowWeWork({ onNavigate }: NavigationProps) {
  const [active, setActive] = useState(0);
  const stage = PROCESS_STAGES[active];
  const reduced = useReducedMotion();
  return (
    <section className="paper">
      <div className="wrap section-space">
        <SectionHeading title="From brief to handover">
          <TextLink onClick={() => onNavigate('approach')}>Our approach</TextLink>
        </SectionHeading>
        <Reveal className="grid md:grid-cols-[1fr_2fr] items-center gap-7 md:gap-16 lg:gap-24">
          <div className="border-b border-(--border)" role="group" aria-label="Project phases">
            {PROCESS_STAGES.map((item, i) => (
              <button key={item.name} onClick={() => setActive(i)} aria-pressed={active === i} aria-controls="phase-detail"
                className="relative flex items-center gap-5 text-left font-medium text-(--text-secondary) aria-pressed:text-(--text-primary) hover:text-(--text-primary) transition-colors w-full border-t border-(--border) py-3">
                <span className="font-mono text-xs">0{i + 1}</span>
                {item.name}
                {i === active && <motion.span layoutId={reduced ? undefined : 'phase'} className="absolute left-0 top-0 h-px w-full bg-current" />}
              </button>
            ))}
          </div>
          <div id="phase-detail" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={stage.name} initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .35, ease: [.16, 1, .3, 1] }}>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-balance">{stage.question}</h3>
                <p className="copy max-w-2xl mt-4">{stage.description}</p>
                <p className="mt-5 text-sm leading-relaxed"><strong>Deliverables</strong> · {stage.outputs.join(', ')}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
