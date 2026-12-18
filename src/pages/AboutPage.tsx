import { NavigationProps } from '../types';
import { Reveal } from '../components/common/MotionPrimitives';
import { PageIntro, TextLink } from '../components/common/Editorial';
import { ClosingCTA } from '../components/home/ClosingCTA';
import { LeadershipSection } from '../components/home/LeadershipSection';
import dictPhoto from '../../assets/DICT.jpg';

export function AboutPage({ onNavigate }: NavigationProps) {
  return (
    <>
      <PageIntro title="ALZA.Net IT Solutions">We’re a software engineering and IT consulting company in Bohol, Philippines. We work with local governments, institutions and businesses across Central Visayas.</PageIntro>
      <section className="wrap section-space grid lg:grid-cols-[1.2fr_1fr] items-center gap-8 lg:gap-16">
        <Reveal>
          <figure>
            <img src={dictPhoto} alt="Group photograph of participants in the DICT startup grant initiative" className="w-full rounded-lg aspect-[8/5] object-cover" />
            <figcaption className="copy mt-3 text-sm">DICT Startup Grant technology innovation showcase</figcaption>
          </figure>
        </Reveal>
        <Reveal delay={.08}>
          <h2 className="type-h2 text-balance">We find. We solve. We lift.</h2>
          <p className="copy mt-5">Working in Bohol lets us sit down with municipal staff and see how a request moves between offices. A delay might start with a missing signature, a duplicate record or a spreadsheet that only one person can update.</p>
          <p className="copy mt-4 mb-3">Our goal is to make those tasks easier for the people responsible for them. We build the software with staff input and give local teams the training and documentation to manage it after launch.</p>
          <TextLink onClick={() => onNavigate('approach')}>How we work</TextLink>
        </Reveal>
      </section>
      <section className="paper">
        <div className="wrap section-space grid lg:grid-cols-[.7fr_1fr] gap-7 lg:gap-16">
          <Reveal><h2 className="type-h2">Leadership and team</h2></Reveal>
          <LeadershipSection />
        </div>
      </section>
      <ClosingCTA onNavigate={onNavigate} />
    </>
  );
}
