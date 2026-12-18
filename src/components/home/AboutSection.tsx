import { COMPANY_INFO } from '../../data/companyData';
import { NavigationProps } from '../../types';
import { Reveal } from '../common/MotionPrimitives';
import { TextLink } from '../common/Editorial';
import { LeadershipSection } from './LeadershipSection';

export function AboutSection({ onNavigate }: NavigationProps) {
  return (
    <section className="wrap section-space grid lg:grid-cols-[.7fr_1fr] gap-7 lg:gap-16">
      <Reveal>
        <h2 className="type-h2 text-balance">The people behind ALZA</h2>
        <p className="copy mt-5 mb-3 max-w-md">{COMPANY_INFO.positioning} Our team is based in Bohol.</p>
        <TextLink onClick={() => onNavigate('about')}>About the company</TextLink>
      </Reveal>
      <LeadershipSection />
    </section>
  );
}
