export const ROLE_SUGGESTIONS = [
  'product designer',
  'product manager',
  'production manager',
  'production worker',
  'product owner',
  'production',
  'production operator',
  'production supervisor',
  'project manager',
  'program manager',
];

export const LOCATION_SUGGESTIONS = [
  'Macquarie Park, NSW',
  'Melbourne, VIC',
  'Mildura, VIC',
  'Mackay, QLD',
  'Mount Gambier, SA',
  'Murray Bridge, SA',
  'Sydney, NSW',
  'Brisbane, QLD',
  'Perth, WA',
  'Adelaide, SA',
];

export interface ExtractedRole {
  id: string;
  title: string;
  company: string;
  period: string;
  bullets: string[];
}

export const EXTRACTED_RESUME_ROLES: ExtractedRole[] = [
  {
    id: 'role-1',
    title: 'Customer Service Representative',
    company: 'Park hill soccer club',
    period: 'Dec 2016 - Mar 2017 (4 months)',
    bullets: [
      'Served customers',
      'Handled cash including operating of cash register',
    ],
  },
  {
    id: 'role-2',
    title: 'Customer Service Representative',
    company: 'Park hill soccer club',
    period: 'Dec 2016 - Mar 2017 (4 months)',
    bullets: [
      'Served customers',
      'Handled cash including operating of cash register',
    ],
  },
];

export const AGENT_COPY = {
  greet:
    "Hi, I'm your SEEK career agent. Let's help you find great job matches quickly. To get started, what is your name?",
  thanksName: (firstName: string) =>
    `Thanks ${firstName}, I'll keep this quick and help you set things up step by step.`,
  askRole: 'What kind of role are you looking for right now?',
  gotRole: (role: string) => `Got it. You're exploring ${role} roles.`,
  askLocation: 'Where are you looking to work?',
  askHomeConfirm: (location: string) =>
    `Would you like to set ${location} as your home location?`,
  askWorkOrElsewhere: (location: string) =>
    `Are you looking to work in ${location} or are you looking to work elsewhere?`,
  keepLocation: (location: string) => `Perfect. I'll keep ${location} in mind.`,
  askSalary:
    'Do you have a salary range in mind for your next role? If it helps, you can enter it as a monthly or yearly amount.',
  thanksSalary:
    "Thanks. I'll use your salary expectations as a guide when I tailor recommendations.",
  askDetails:
    'Are there any other things that are important for you in regards to your next role?',
  thanksDetails:
    "Understood, we'll keep these preferences in mind as we look for your next role.",
  askCareer:
    'Would you like to upload your career history? Uploading it can help me understand your background and improve your recommendations.',
  askResume:
    'Would you like to upload your resume? Uploading it can help me understand your background and improve your recommendations.',
  askVisibility:
    'How visible would you like your profile to be on SEEK? This controls who can view your profile, whether your resume is visible, and how employers can contact you.',
  summary: (role: string, location: string, salary: string) =>
    `Alright, I got everything I need. You're looking for ${role} roles based in ${location} with ${salary}.`,
} as const;
