import { ArrowUpRight } from 'lucide-react';
import dictPhoto from '../../assets/DICT.jpg';
import launchPhoto from '../../assets/IntraOffice02.jpg';
import { BTX, ONE_TALIBON, SHOWCASE_NAMES, UPCOMING } from '../data/companyData';
import { ProjectProps } from '../types';
import { PageIntro, SectionHeading, TextLink } from '../components/common/Editorial';
import { Reveal, StaggerGroup, StaggerItem, DepthCard } from '../components/common/MotionPrimitives';
import { ClosingCTA } from '../components/home/ClosingCTA';

export function MilestonePreview({ onNavigate, onSelectProject }: ProjectProps) {
  return (
    <section className="wrap section-space">
      <SectionHeading title="Achievements and milestones">
        <TextLink onClick={() => onNavigate('achievements')}>View milestones</TextLink>
      </SectionHeading>
      <Reveal className="grid md:grid-cols-[1.2fr_1fr] gap-7 lg:gap-16 items-center">
        <img className="w-full aspect-[16/10] object-cover rounded-lg" src={dictPhoto} alt="Participants at the DICT startup grant initiative" loading="lazy" />
        <div>
          <h3 className="text-2xl sm:text-3xl tracking-tight font-semibold">DICT Startup Grant showcase</h3>
          <p className="copy mt-3 mb-6">ALZA presented {SHOWCASE_NAMES[0]}, {SHOWCASE_NAMES[1]} and {SHOWCASE_NAMES[2]} as part of the technology innovation showcase.</p>
          <h3 className="font-semibold mb-3">Upcoming launches</h3>
          {UPCOMING.map(project => (
            <button key={project.name} onClick={() => onSelectProject(project)} className="flex items-center w-full text-left gap-4 border-t border-(--border) py-3 group font-medium">
              <img src={project.image} alt="" loading="lazy" className="w-20 rounded-sm" />
              {project.name}
              <ArrowUpRight size={18} className="ml-auto shrink-0 group-hover:translate-x-1 transition-transform" />
            </button>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function AchievementsPage({ onNavigate, onSelectProject }: ProjectProps) {
  return (
    <>
      <PageIntro title="Achievements and milestones">ALZA’s work in Bohol spans a municipal portal launch, a technology showcase and two public information projects in preparation.</PageIntro>
      <section className="wrap section-space grid lg:grid-cols-[1.35fr_1fr] gap-8 lg:gap-16 items-center">
        <Reveal>
          <img className="rounded-lg w-full aspect-[8/5] object-cover" src={dictPhoto} alt="Group photograph from the DICT startup grant initiative" />
        </Reveal>
        <Reveal delay={.08}>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">DICT Startup Grant</h2>
          <p className="copy mt-4">ALZA presented three projects at the technology innovation showcase.</p>
          <ul className="my-5">
            {SHOWCASE_NAMES.map(name => <li key={name} className="py-3 text-lg font-semibold border-b border-(--border)">{name}</li>)}
          </ul>
          <p className="copy">{BTX.summary}</p>
          <TextLink detail onClick={() => onSelectProject(BTX)}>Explore BTX</TextLink>
        </Reveal>
      </section>
      <section className="paper">
        <div className="wrap section-space grid lg:grid-cols-[.8fr_1.2fr] items-center gap-7 lg:gap-16">
          <Reveal>
            <p className="type-eyebrow text-(--text-secondary) mb-4">Launched</p>
            <h2 className="type-h2 text-balance">{ONE_TALIBON.name}</h2>
            <p className="copy my-5">{ONE_TALIBON.detail}</p>
            <TextLink detail onClick={() => onSelectProject(ONE_TALIBON)}>View portal project</TextLink>
          </Reveal>
          <Reveal>
            <img className="w-full rounded-lg aspect-[16/10] object-cover" loading="lazy" src={launchPhoto} alt="Staff meeting in Talibon for the intraoffice portal launch" />
          </Reveal>
        </div>
      </section>
      <section className="wrap section-space">
        <SectionHeading title="Upcoming launches" />
        <StaggerGroup className="grid md:grid-cols-2 gap-9 lg:gap-14">
          {UPCOMING.map(project => (
            <StaggerItem key={project.name}>
              <DepthCard roundedClass="rounded-lg" tiltStrength={2.5}>
                <button onClick={() => onSelectProject(project)} aria-label={`View ${project.name}`}>
                  <img src={project.image} alt={project.alt} loading="lazy" className="w-full aspect-[2/1] object-contain" />
                </button>
              </DepthCard>
              <h3 className="type-h3 mt-6 mb-2">{project.name}</h3>
              <p className="copy">{project.summary}</p>
              <TextLink detail onClick={() => onSelectProject(project)}>Project details</TextLink>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
      <ClosingCTA onNavigate={onNavigate} />
    </>
  );
}
