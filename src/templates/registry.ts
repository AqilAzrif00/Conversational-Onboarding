export interface TemplateMeta {
  path: string;
  title: string;
  shortLabel: string;
  description: string;
  tags: string[];
}

/** FY27 designer templates — keep in sync with routes in templateRoutes.tsx */
export const TEMPLATE_REGISTRY: TemplateMeta[] = [
  {
    path: '/templates/talent-search',
    shortLabel: 'Talent Search',
    title: 'Employer talent search & candidate drawer',
    description:
      'Full hirer experience: filters, results list, pagination, and deep candidate profile drawer with tabs.',
    tags: ['Employer', 'Drawer'],
  },
  {
    path: '/templates/screening',
    shortLabel: 'Screening',
    title: 'High-volume screening workspace',
    description:
      'Dataset-driven candidate review with buckets, questions, and drawer detail — built for scale scenarios.',
    tags: ['Data-heavy', 'Employer'],
  },
  {
    path: '/templates/employer-dashboard',
    shortLabel: 'Employer dashboard',
    title: 'Employer home dashboard (table + tiles)',
    description:
      'Header, banner, responsive jobs table/cards, and advisory tiles for an employer home experience.',
    tags: ['Employer', 'Table', 'Tiles'],
  },
  {
    path: '/templates/job-ad-builder',
    shortLabel: 'Job ad builder',
    title: 'Create a job ad (steps + preview)',
    description:
      'Multi-step job ad builder scaffold with screening selection and a preview drawer.',
    tags: ['Employer', 'Form', 'Drawer'],
  },
  {
    path: '/templates/candidate-homepage',
    shortLabel: 'Career feed',
    title: 'Candidate homepage (career feed)',
    description:
      'SEEK candidate homepage with hero search, recent searches, recommended job cards, AI refinement, and saved searches/jobs sidebar.',
    tags: ['Job seeker', 'Marketing site'],
  },
  {
    path: '/templates/conversational-onboarding',
    shortLabel: 'Onboarding chat',
    title: 'Conversational onboarding (AI Career Agent)',
    description:
      'Multi-step AI Career Agent chat: name, role, location, home location, salary, preferences, resume/career history, visibility, then post-onboarding home.',
    tags: ['Job seeker', 'Conversation', 'Onboarding'],
  },
];
