import { ServiceProps } from '../../types';
import { Reveal } from '../common/MotionPrimitives';
import { TextLink } from '../common/Editorial';
import { ExpertiseStrip } from './ExpertiseStrip';

export function WhatWeDo({ onNavigate, onSelectService }: ServiceProps) {
  return (
    <section className="paper">
      <div className="wrap section-space grid lg:grid-cols-[.65fr_1fr] gap-7 lg:gap-20 items-start">
        <Reveal className="lg:sticky lg:top-32">
          <h2 className="type-h2 text-balance">Software and IT services</h2>
          <p className="copy my-5 max-w-md">We help offices replace paper forms, connect existing systems and build digital services for the public.</p>
          <TextLink onClick={() => onNavigate('services')}>Explore all services</TextLink>
        </Reveal>
        <ExpertiseStrip onSelectService={onSelectService} />
      </div>
    </section>
  );
}
