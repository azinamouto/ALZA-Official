import { ArrowUp } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { NavigationProps, PageRoute, ROUTES } from '../../types';
import { Brand } from './Brand';

export function Footer({ onNavigate, onOpenPrivacy }: NavigationProps & { onOpenPrivacy: () => void }) {
  return (
    <footer className="border-t border-(--border)">
      <div className="wrap">
        <div className="grid sm:grid-cols-2 gap-7 py-10 sm:py-14 items-center">
          <div>
            <button className="flex items-center gap-4 font-semibold text-left" onClick={() => onNavigate('home')}>
              <Brand /> {COMPANY_INFO.name}
            </button>
            <p className="copy text-sm mt-4">{COMPANY_INFO.location}</p>
            <a href={`mailto:${COMPANY_INFO.primaryEmail}`} className="inline-block py-2 text-sm hover:underline underline-offset-4">{COMPANY_INFO.primaryEmail}</a>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 sm:justify-self-end gap-x-5 sm:gap-x-14 text-sm">
            {(Object.keys(ROUTES) as PageRoute[]).map(page => (
              <button key={page} className="text-left py-3 hover:underline underline-offset-4" onClick={() => onNavigate(page)}>{ROUTES[page]}</button>
            ))}
          </nav>
        </div>
        <div className="flex flex-wrap gap-x-6 items-center py-4 border-t border-(--border) text-xs text-(--text-secondary)">
          <span className="mr-auto py-3">© {new Date().getFullYear()} {COMPANY_INFO.name}</span>
          <button className="min-h-11 hover:text-(--text-primary)" onClick={onOpenPrivacy}>Privacy policy</button>
          <button className="min-h-11 inline-flex gap-2 items-center hover:text-(--text-primary)" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <ArrowUp size={15} /></button>
        </div>
      </div>
    </footer>
  );
}
