import { TEAM } from '../../data/companyData';
import { StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

export function LeadershipSection() {
  return (
    <StaggerGroup className="space-y-8">
      {TEAM.map(({ group, members }) => (
        <StaggerItem key={group}>
          <h3 className="font-semibold text-(--text-secondary) text-sm border-b border-(--border-strong) pb-3">{group}</h3>
          <dl className="divide-y divide-(--border)">
            {members.map(({ name, role }) => (
              <div key={name} className="grid sm:grid-cols-[.85fr_1fr] gap-1 sm:gap-6 py-4 items-baseline">
                <dt className="text-xl font-semibold tracking-tight">{name}</dt>
                <dd className="copy text-[15px]">{role}</dd>
              </div>
            ))}
          </dl>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
