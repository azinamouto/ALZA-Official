import { ArrowUpRight, Plus } from 'lucide-react';
import { GAD_SDD, SERVICES_DATA } from '../data/companyData';
import { ServiceProps } from '../types';
import { Reveal, DepthCard } from '../components/common/MotionPrimitives';
import { PageIntro } from '../components/common/Editorial';
import { ExpertiseStrip } from '../components/home/ExpertiseStrip';
import { ClosingCTA } from '../components/home/ClosingCTA';

const questions = [
  ['How can we work together?', 'We can review an existing system, plan and build a new application in phases, or maintain software after launch. We agree on the scope and handover with your team before development.'],
  ['Do you work with local governments?', 'Yes. Our work with municipal offices includes the One Talibon Intraoffice Portal and systems for Gender and Development reporting.'],
  ['Can we keep our existing records?', 'We review paper forms and spreadsheets with your staff, define how each field maps to the new database and check sample imports before migrating records.'],
  ['Who owns the source code?', 'Unless your agreement specifies otherwise, your organization owns the custom software on handover and acceptance. We include the source code, database files and administrator documentation.'],
];

export function ServicesPage({ onNavigate, onSelectService }: ServiceProps) {
  const primary = SERVICES_DATA[0];
  return (
    <>
      <PageIntro title="Services">We work with public offices and businesses to plan technology investments, develop software and maintain systems after launch.</PageIntro>
      <div className="wrap section-space">
        <section className="grid lg:grid-cols-[.8fr_1fr] gap-8 lg:gap-20 items-center mb-10 lg:mb-16">
          <Reveal>
            <h2 className="type-h2 text-balance">{primary.title}</h2>
            <p className="copy my-5">{primary.description}</p>
            <button className="btn-primary-depth action mt-2" onClick={() => onSelectService(primary)}>View service details <ArrowUpRight size={17} /></button>
          </Reveal>
          <Reveal delay={0.08}>
            <DepthCard roundedClass="rounded-xl" tiltStrength={2.2}>
              <figure className="project-frame px-5 pt-6 sm:px-10 sm:pt-10">
                <img src={GAD_SDD.image} alt={GAD_SDD.alt} className="w-full rounded-md shadow-xl" />
                <figcaption className="text-white/80 text-sm py-5">GAD-SDD · Preview of Talibon’s TAGAD transparency portal</figcaption>
              </figure>
            </DepthCard>
          </Reveal>
        </section>
        <ExpertiseStrip supporting onSelectService={onSelectService} />
      </div>
      <section className="paper">
        <div className="wrap section-space grid lg:grid-cols-[.65fr_1fr] gap-7 lg:gap-20">
          <Reveal><h2 className="type-h2">Working with ALZA</h2></Reveal>
          <Reveal>
            {questions.map(([q, a]) => (
              <details key={q} className="group border-b border-(--border) first:border-t">
                <summary className="flex items-center justify-between gap-3 py-5 text-lg font-semibold">
                  {q}<Plus className="shrink-0 group-open:rotate-45 transition-transform" size={20} />
                </summary>
                <p className="copy pb-6 pr-5">{a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </section>
      <ClosingCTA onNavigate={onNavigate} />
    </>
  );
}
