export const ROUTES = {
  home: 'Home',
  services: 'Services',
  work: 'Work',
  achievements: 'Achievements',
  approach: 'Approach',
  about: 'About',
  contact: 'Contact',
} as const;

export type PageRoute = keyof typeof ROUTES;
export interface NavigationProps {
  onNavigate: (page: PageRoute) => void;
}

export interface ServiceItem {
  title: string;
  summary: string;
  description: string;
  scope: string[];
  handover: string;
}

export interface ProjectItem {
  name: string;
  category: 'Government' | 'Transport' | 'Internal tools';
  status: 'Launched' | 'Upcoming launch' | 'DICT showcase' | 'Internal use';
  summary: string;
  detail: string;
  capabilities: string[];
  image?: string;
  alt?: string;
  technology?: string;
}

export interface ProjectProps extends NavigationProps {
  onSelectProject: (project: ProjectItem) => void;
}

export interface ServiceProps extends NavigationProps {
  onSelectService: (service: ServiceItem) => void;
}
