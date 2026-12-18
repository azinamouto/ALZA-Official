import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FEATURED_WORK } from '../../data/companyData';
import { ProjectProps } from '../../types';
import { DepthCard, Reveal } from '../common/MotionPrimitives';
import { SectionHeading, TextLink } from '../common/Editorial';

export function SelectedWork({ onNavigate, onSelectProject }: ProjectProps) {
  const [index, setIndex] = useState(0);
  const project = FEATURED_WORK[index];
  const step = (by: number) => setIndex(current => (current + by + FEATURED_WORK.length) % FEATURED_WORK.length);
  return (
    <section className="wrap section-space" aria-label="Selected work" aria-roledescription="carousel">
      <SectionHeading title="Selected work">
        <TextLink onClick={() => onNavigate('work')}>All projects</TextLink>
      </SectionHeading>
      <Reveal className="grid lg:grid-cols-[1.4fr_1fr] lg:items-center gap-7 lg:gap-16">
        <DepthCard roundedClass="rounded-xl" tiltStrength={2.4} hoverY={-4}>
          <button className="project-frame aspect-[16/10] w-full" onClick={() => onSelectProject(project)} aria-label={`View ${project.name}`}>
            <AnimatePresence initial={false}>
              <motion.img key={project.name} src={project.image} alt={project.alt} loading="lazy"
                initial={{ opacity: 0, scale: 1.025 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: .45 }}
                className="absolute inset-0 w-full h-full object-contain px-[6%]" />
            </AnimatePresence>
          </button>
        </DepthCard>
        <div className="flex flex-col">
          <div aria-live="polite" aria-atomic="true">
            <motion.div key={project.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .35 }}>
              <p className="type-eyebrow mb-4 text-(--text-secondary)">{project.status}</p>
              <h3 className="text-3xl sm:text-4xl lg:text-[clamp(1.9rem,3vw,2.75rem)] leading-[1.13] tracking-tight font-semibold text-balance">{project.name}</h3>
              <p className="copy mt-4 mb-3 max-w-xl">{project.summary}</p>
              <TextLink detail onClick={() => onSelectProject(project)}>Project details</TextLink>
            </motion.div>
          </div>
          <div className="flex gap-3 items-center mb-5 pb-4 border-b lg:mb-0 lg:pb-0 lg:mt-5 lg:pt-5 lg:border-b-0 lg:border-t border-(--border) order-first lg:order-last">
            <span className="mr-auto font-mono text-sm text-(--text-secondary)">{index + 1} / {FEATURED_WORK.length}</span>
            <button className="icon-action" aria-label="Previous project" onClick={() => step(-1)}><ArrowLeft size={18} /></button>
            <button className="icon-action" aria-label="Next project" onClick={() => step(1)}><ArrowRight size={18} /></button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
