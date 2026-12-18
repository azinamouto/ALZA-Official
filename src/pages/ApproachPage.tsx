import { PROCESS_STAGES } from '../data/companyData';
import { NavigationProps } from '../types';
import { Reveal } from '../components/common/MotionPrimitives';
import { PageIntro } from '../components/common/Editorial';
import { ClosingCTA } from '../components/home/ClosingCTA';

export function ApproachPage({ onNavigate }: NavigationProps) {
  return (
    <>
      <PageIntro title="Our approach">A project starts with the people who will use the software. At each stage, your team has something concrete to review, from a workflow map to a working application.</PageIntro>
      <section className="wrap section-space grid lg:grid-cols-[.42fr_1fr] items-start gap-8 lg:gap-16">
        <Reveal className="lg:sticky lg:top-32">
          <h2 className="type-h2">Project delivery</h2>
          <p className="copy mt-5 max-w-xl">We agree on the scope, responsibilities and review points with you before the first build.</p>
        </Reveal>
        <ol>
          {PROCESS_STAGES.map((stage, i) => (
            <li key={stage.name} className="relative border-l border-(--border-strong) pl-7 ml-1 pb-10 last:pb-0 last:border-transparent">
              <span className="absolute top-0 -left-[5px] size-[9px] rounded-full bg-(--accent)" />
              <Reveal y={12}>
                <h3 className="type-h3 -translate-y-1.5">{stage.name}</h3>
                <p className="copy max-w-2xl mt-2">{stage.description}</p>
                <p className="text-sm mt-4 leading-relaxed"><strong>Deliverables</strong> · {stage.outputs.join(', ')}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
      <section className="paper">
        <div className="wrap section-space grid gap-7 md:grid-cols-[.8fr_1fr] lg:gap-16">
          <Reveal><h2 className="type-h2 text-balance">Checks before launch</h2></Reveal>
          <Reveal className="space-y-6">
            <div><h3 className="type-h3">Records and permissions</h3><p className="copy mt-2">We check for duplicates, verify relationships between records and test what each role can view or change.</p></div>
            <div><h3 className="type-h3">Connectivity and devices</h3><p className="copy mt-2">We test on slow networks and check whether a request can be retried safely after a connection drops.</p></div>
            <div><h3 className="type-h3">Long-term maintenance</h3><p className="copy mt-2">We review deployment steps, database backups and recovery procedures with the team responsible for the system.</p></div>
          </Reveal>
        </div>
      </section>
      <ClosingCTA onNavigate={onNavigate} />
    </>
  );
}
