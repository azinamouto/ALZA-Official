import React from 'react';
import { PageRoute } from '../../types';
import { ArrowUpRight, MessageSquare, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { Reveal } from '../common/MotionPrimitives';
import { MagneticButton } from '../common/MagneticButton';

interface ClosingCTAProps {
  onNavigate: (page: PageRoute) => void;
}

export const ClosingCTA: React.FC<ClosingCTAProps> = ({ onNavigate }) => {
  return (
    <section className="py-14 sm:py-18 bg-[#0A0A0C] dark:bg-[#050506] text-[#F5F5F7] relative overflow-hidden border-b border-white/10">
      {/* Background cosmic technical grid */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#FFFFFF 1px, transparent 1px), linear-gradient(90deg, #FFFFFF 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Liquid monochromatic ambient bloom */}
      <div
        className="absolute top-1/2 right-[15%] -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-[120px] pointer-events-none opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.08) 0%, rgba(161,161,170,0.02) 50%, transparent 75%)',
        }}
      />

      {/* Faint orbital line */}
      <div className="absolute -bottom-52 -right-44 w-[620px] h-[620px] rounded-full border border-white/[0.07] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <Reveal className="flex flex-wrap justify-between items-center gap-7">
          <div>
            <h2 className="type-h2 text-white mb-3 text-balance">Have a project in mind?</h2>
            <p className="text-white/70">Tell us who will use it and what they need to do.</p>
          </div>
          <div className="flex flex-col items-start gap-2">
            <MagneticButton
              onClick={() => onNavigate('contact')}
              strength={0.2}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold text-[#050506] bg-[#F5F5F7] hover:bg-white transition-all duration-300 hover:-translate-y-0.5 rounded-xl shadow-[0_8px_24px_-4px_rgba(255,255,255,0.18)] whitespace-nowrap cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#050506]" />
              <span>Discuss a Project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <a
              href={`mailto:${COMPANY_INFO.primaryEmail}`}
              className="flex items-center gap-2.5 text-sm text-white/80 hover:text-white transition-colors py-3"
            >
              <Mail className="w-4 h-4" />
              <span>{COMPANY_INFO.primaryEmail}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
