import type { ServiceItem, ProjectItem } from '../types';
import portalPreview from '../../assets/intraOffice01.png';
import gadPreview from '../../assets/GAD-SDD.png';
import talGovPreview from '../../assets/TALGOV.png';

export const COMPANY_INFO = {
  name: 'ALZA.Net IT Solutions',
  location: 'Bohol, Philippines',
  primaryEmail: 'contactalza.net@gmail.com',
  positioning: 'We build software for local governments, institutions and businesses in the Philippines.',
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    title: 'Custom Software Development',
    summary: 'Internal systems that track requests, route approvals and automate repetitive work.',
    description: 'We follow a task from the first form to the final decision. Then we build an application around the people who enter, check and approve the information.',
    scope: [
      'Tailored enterprise applications and internal management systems',
      'Business process automation for routing, review and verification',
      'Access rules for staff, managers and administrators',
      'Data migration from spreadsheets and existing databases',
    ],
    handover: 'Application source code, database schema, migration scripts and a guide for administrators.',
  },
  {
    title: 'Web Application Development',
    summary: 'Business websites, public portals and dashboards that staff can manage in-house.',
    description: 'We design the experience on both sides of a website. Visitors can find information and services, while staff can publish updates and manage records.',
    scope: [
      'Business websites and enterprise web platforms',
      'Government and institutional portals',
      'Content management systems for editors',
      'Administrative dashboards with role-based access',
    ],
    handover: 'A responsive web application, publishing tools and instructions for the people who maintain the site.',
  },
  {
    title: 'Mobile Application Development',
    summary: 'Android apps for passengers, transport operators and teams working in the field.',
    description: 'We design mobile workflows around the task at hand, from checking the next leg of a trip to updating a business record away from the office.',
    scope: [
      'Android applications for day-to-day business operations',
      'Passenger and operator interfaces for transport services',
      'Location-aware features for travel and field work',
      'Integration with existing information systems',
    ],
    handover: 'An Android application, integration documentation and a guide to installation and use.',
  },
  {
    title: 'Data Systems and Analytics',
    summary: 'Shared databases and reporting dashboards that bring records from multiple offices together.',
    description: 'We work with the people who prepare reports to define each measure, trace its source and decide how to flag missing or inconsistent entries.',
    scope: [
      'Data management systems for encoding and consolidation',
      'Information processing, validation and duplicate detection',
      'Reporting dashboards and data visualization',
      'Decision-support tools and exports for institutional reporting',
    ],
    handover: 'A structured database, reporting views, dashboards and documentation of data definitions and checks.',
  },
  {
    title: 'IT Consulting and Digital Transformation',
    summary: 'Technology planning, workflow reviews and integration advice for existing or proposed systems.',
    description: 'We map how information moves through your organization and identify where a change in process, a new application or an integration would help.',
    scope: [
      'Digital workflow assessment and technology planning',
      'System architecture, data models and access controls',
      'API design and integration with legacy software',
      'Technical consulting and feasibility reviews',
    ],
    handover: 'A prioritized implementation plan with system diagrams, integration requirements and technical recommendations.',
  },
];

export const ONE_TALIBON: ProjectItem = {
  name: 'One Talibon Intraoffice Portal',
  category: 'Government',
  status: 'Launched',
  summary: 'Talibon’s municipal staff now have one place to find office information, follow internal procedures and coordinate work across departments.',
  detail: 'ALZA launched One Talibon as a digital workplace for the municipal government. It brings the information staff need for day-to-day tasks together with the processes they follow when work moves between offices.',
  capabilities: ['Central access to office information', 'Internal government workflows', 'Coordination between municipal departments'],
  image: portalPreview,
  alt: 'One Talibon Intraoffice Portal homepage with Talibon Municipal Hall and the employee login',
};

export const GAD_SDD: ProjectItem = {
  name: 'GAD-SDD',
  category: 'Government',
  status: 'Upcoming launch',
  summary: 'The Gender and Development Statistical Database will help offices encode and consolidate statistics, explore trends and prepare institutional reports.',
  detail: 'The database brings Gender and Development records from different offices into a common format. Staff will be able to review program data in analytical dashboards and use it to inform planning decisions.',
  capabilities: ['Sex-disaggregated data entry and verification', 'Consolidated statistics for institutional reporting', 'Dashboards for demographics, programs and budget monitoring'],
  image: gadPreview,
  alt: 'Preview of TAGAD, Talibon’s Gender and Development Transparency Portal',
  technology: 'TypeScript, React, Node.js, Express and PostgreSQL',
};

export const TALGOV: ProjectItem = {
  name: 'TalGov Official Website',
  category: 'Government',
  status: 'Upcoming launch',
  summary: 'Talibon’s new municipal website will give residents access to announcements, public documents and information about local services.',
  detail: 'The public website and its content management system are being prepared for launch together. Municipal staff will be able to publish announcements and keep service information current for residents.',
  capabilities: ['Municipal information and barangay profiles', 'News, announcements and public downloads', 'Administrative content management'],
  image: talGovPreview,
  alt: 'Preview of the Municipality of Talibon website with public service links and featured news',
};

export const BTX: ProjectItem = {
  name: 'Bohol Terminal Express (BTX)',
  category: 'Transport',
  status: 'DICT showcase',
  summary: 'BTX helps passengers and operators coordinate ferry crossings with local public transport on island and mainland routes.',
  detail: 'A trip between islands often continues by road after the ferry docks. BTX is designed to help passengers and operators coordinate those connections and make onward travel easier to arrange.',
  capabilities: ['Passenger and operator coordination', 'Connections between maritime routes and local public transport', 'Travel planning across island and mainland routes'],
};

const DEVKIT: ProjectItem = {
  name: 'ALZA DevKit',
  category: 'Internal tools',
  status: 'Internal use',
  summary: 'Our engineers generate sample records and check database migrations before testing an application.',
  detail: 'DevKit reads a database schema and creates linked test records. Engineers can reproduce a test with the same data, including Philippine geographic hierarchies, without using client records.',
  capabilities: ['SQL schema import and migration checks', 'Synthetic datasets with linked records', 'Repeatable database seeding for integration tests'],
  technology: 'Node.js, TypeScript and a PostgreSQL schema parser',
};

export const UPCOMING = [GAD_SDD, TALGOV];
export const FEATURED_WORK = [ONE_TALIBON, ...UPCOMING];
export const PROJECTS_DATA = [...FEATURED_WORK, BTX, DEVKIT];
export const SHOWCASE_NAMES = [BTX.name, 'Pagalantawon', 'SUGO App'];

export const PROCESS_STAGES = [
  {
    name: 'Discovery',
    question: 'Where does work slow down?',
    description: 'We sit with the people who do the work. Together we trace a request through forms, spreadsheets and approvals, including what happens when a record is incomplete.',
    outputs: ['Workflow map', 'Requirements and project scope', 'Feasibility assessment'],
  },
  {
    name: 'System design',
    question: 'How should the parts fit together?',
    description: 'We sketch the screens, define who can change each record and map connections to existing systems. Staff can review the workflow before development begins.',
    outputs: ['Interface prototypes', 'Data model and API specifications', 'Access and permissions matrix'],
  },
  {
    name: 'Development',
    question: 'What can staff try first?',
    description: 'We build one working part of the system at a time. Regular demonstrations let the people who will use it test a task and flag missing steps early.',
    outputs: ['Working application modules', 'Database migration scripts', 'Test versions for review'],
  },
  {
    name: 'Validation',
    question: 'What happens when something goes wrong?',
    description: 'We test incomplete forms, interrupted connections and access restrictions. Staff run through their usual tasks on the devices they use at work.',
    outputs: ['Functional and integration test results', 'Access and device checks', 'User acceptance review'],
  },
  {
    name: 'Handover',
    question: 'Who will run the system after launch?',
    description: 'We deploy the application, train staff and walk administrators through maintenance. Together we decide how to handle support requests and future changes.',
    outputs: ['Deployment and source code', 'Administrator and user guides', 'Training and maintenance plan'],
  },
];

export const TEAM = [
  {
    group: 'Co-founders',
    members: [
      { name: 'Jhary Caturza', role: 'CEO and Marketing Lead' },
      { name: 'AJ Rienze Josol', role: 'CTO, Technology Lead and Full-Stack Developer' },
    ],
  },
  {
    group: 'Team',
    members: [
      { name: 'George Torcino', role: 'Sales and Marketing' },
      { name: 'Hyacinth Mesina', role: 'Senior Developer' },
    ],
  },
];
