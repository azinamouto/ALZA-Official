import { useState } from 'react';
import { ArrowUpRight, CodeXml, Ship } from 'lucide-react';
import { PROJECTS_DATA } from '../data/companyData';
import { ProjectProps, ProjectItem } from '../types';
import { PageIntro, TextLink } from '../components/common/Editorial';
import { Reveal, StaggerGroup, StaggerItem } from '../components/common/MotionPrimitives';
import { ClosingCTA } from '../components/home/ClosingCTA';

const filters: ('All projects' | ProjectItem['category'])[] = ['All projects', 'Government', 'Transport', 'Internal tools'];

export function WorkPage({ onNavigate, onSelectProject }: ProjectProps) {
  const [filter, setFilter] = useState(filters[0]);
  const projects = PROJECTS_DATA.filter(p => filter === 'All projects' || filter === p.category);
  return (
    <>
      <PageIntro title="Our work">Explore the tools we build for municipal staff, residents and passengers, along with the software our own engineers use.</PageIntro>
      <section className="wrap pt-7 pb-14 sm:pt-10 sm:pb-18">
        <Reveal className="flex flex-wrap items-center justify-between mb-5 gap-x-6 gap-y-2">
          <div className="flex flex-wrap justify-between w-full sm:w-auto gap-x-2 sm:gap-x-6 text-[13px] sm:text-sm max-[370px]:grid max-[370px]:grid-cols-2 max-[370px]:justify-items-start" role="group" aria-label="Filter projects">
            {filters.map(label => (
              <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}
                className="py-3 border-b-2 border-transparent text-(--text-secondary) hover:text-(--text-primary) transition-colors aria-pressed:font-semibold aria-pressed:text-(--text-primary) aria-pressed:border-current">
                {label === 'All projects' ? 'All' : label}
              </button>
            ))}
          </div>
          <TextLink onClick={() => onNavigate('achievements')}>Achievements and milestones</TextLink>
        </Reveal>
        <StaggerGroup key={filter}>
          {projects.map(project => {
            const Icon = project.category === 'Transport' ? Ship : CodeXml;
            return (
              <StaggerItem key={project.name}>
                <button onClick={() => onSelectProject(project)} className="group w-full grid sm:grid-cols-[30%_1fr] lg:grid-cols-[25%_1fr_1.2fr_auto] gap-5 lg:gap-10 items-center text-left border-t border-(--border) py-7 lg:py-9">
                  <span className="project-frame sm:row-span-2 lg:row-auto aspect-[2/1] rounded-lg flex items-center justify-center">
                    {project.image ? <img src={project.image} alt={project.alt} loading="lazy" className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[0.97]" /> :
                      <Icon size={50} strokeWidth={1.1} className="text-white/80 group-hover:scale-110 transition-transform duration-300" />}
                  </span>
                  <span className="sm:col-start-2 sm:self-end lg:self-center lg:col-auto">
                    <span className="block text-sm text-(--text-secondary) mb-2">{project.status}</span>
                    <span className="type-h3 flex gap-3 justify-between">{project.name}<ArrowUpRight className="lg:hidden shrink-0" /></span>
                  </span>
                  <span className="copy sm:self-start lg:self-center sm:col-start-2 sm:-mt-3 lg:mt-0 lg:col-auto">{project.summary}</span>
                  <ArrowUpRight className="hidden lg:block transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>
      <ClosingCTA onNavigate={onNavigate} />
    </>
  );
}
