import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChartColumn, Code2, Globe, Network, Smartphone } from 'lucide-react';
import { ServiceProps } from '../../types';
import { SERVICES_DATA } from '../../data/companyData';
import { StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const icons = [Code2, Globe, Smartphone, ChartColumn, Network];

export function ExpertiseStrip({ onSelectService, supporting = false }: Pick<ServiceProps, 'onSelectService'> & { supporting?: boolean }) {
  const [active, setActive] = useState(supporting ? 1 : 0);
  const [hovered, setHovered] = useState<number | null>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(Number(entry.target.getAttribute('data-service-index')));
      }
    }, { rootMargin: '-34% 0px -42% 0px', threshold: 0.15 });
    list.current?.querySelectorAll('[data-service-index]').forEach(row => observer.observe(row));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={list} className="border-b border-(--border)">
      <StaggerGroup>
        {SERVICES_DATA.map((service, index) => {
          if (supporting && !index) return null;
          const Icon = icons[index];
          const highlighted = (hovered ?? active) === index;
          return (
            <StaggerItem key={service.title}>
              <button
                data-service-index={index}
                onMouseEnter={() => setHovered(index)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(index)}
                onBlur={() => setHovered(null)}
                onClick={() => onSelectService(service)}
                className="group text-left w-full grid grid-cols-[auto_1fr_auto] gap-3 sm:gap-5 items-start border-t border-(--border) py-6"
              >
                <span className={`grid place-items-center size-9 sm:size-11 rounded-xl transition-all duration-300 ${highlighted ? 'bg-(--accent) text-(--canvas) shadow-lg' : 'bg-(--accent-subtle)'}`}>
                  <Icon size={20} className="group-hover:scale-110 transition-transform duration-300" />
                </span>
                <span className={`max-sm:contents ${supporting ? 'lg:grid lg:grid-cols-[.9fr_1fr] lg:gap-10 lg:items-center' : ''}`}>
                  <span className="type-h3 block text-balance max-sm:self-center">{service.title}</span>
                  <span className={`copy block max-sm:col-span-full max-sm:row-start-2 sm:mt-2 text-[15px] max-w-xl ${supporting ? 'lg:mt-0' : ''}`}>{service.summary}</span>
                </span>
                <ArrowUpRight className="mt-1 max-sm:col-start-3 max-sm:row-start-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={22} />
              </button>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </div>
  );
}
