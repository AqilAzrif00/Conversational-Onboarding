/**
 * Type definitions for candidate data.
 * These types match the structure used in Page3.tsx for the candidate management UI.
 */

export interface BucketCounts {
  New: number;
  Inbox: number;
  Prescreen: number;
  Shortlist: number;
  Interview: number;
  Offer: number;
  Accept: number;
  NotSuitable: number;
  Total: number;
}

export interface ColorScheme {
  foreground: string;
  background: string;
}

export interface Answer {
  text: string;
  isPreferred: boolean;
  order: number;
  count: number;
}

export interface Question {
  text: string;
  statement: string;
  essential: boolean;
  order: number;
  answerType: string;
  answers: Answer[];
  hirerExperience: {
    controlType: string;
    selectionType: string;
  };
}

/**
 * Answer sentiment type for screening questions:
 * - 'verified': Purple hexagon-tick icon (highest confidence, externally verified)
 * - 'positive': Gray tick icon (meets requirements but not verified)
 * - 'negative': No icon (does not meet requirements)
 */
export type AnswerSentiment = 'verified' | 'positive' | 'negative';

export interface RoleRequirement {
  question: string;
  answerType: string;
  rrAnswers: Array<{
    text: string;
    isVerified: boolean;
    /** Determines which icon to show: verified (purple hexagon), positive (gray tick), negative (no icon) */
    sentiment?: AnswerSentiment;
  }>;
  score: number;
  status: string;
  verifications: unknown[];
}

export interface Attachment {
  /** 1 = Resume, 2 = Cover Letter, 4 = Selection Criteria */
  type: number;
  isPdf: boolean;
}

export interface Highlight {
  name: string;
  top?: boolean;
}

/**
 * Work experience entry with dates and achievements
 */
export interface WorkExperience {
  jobTitle: string;
  company: string;
  /** Start date in format "MMM YYYY" (e.g., "May 2022") */
  startDate: string;
  /** End date in format "MMM YYYY" or "Present" */
  endDate: string;
  /** Total duration in months */
  durationMonths: number;
  /** Description of achievements and responsibilities */
  description: string;
  /** Whether this is the current/most recent position */
  isCurrent: boolean;
}

/**
 * Education qualification
 */
export interface Education {
  /** Degree name (e.g., "Bachelor of Commerce (Accounting)") */
  name: string;
  /** Institution name (e.g., "National University of Singapore") */
  institution?: string;
  /** Year of completion or graduation */
  year?: number;
}

/**
 * Professional licence or certification
 */
export interface Licence {
  /** Licence or certification name (e.g., "CA Singapore", "Registered Nurse") */
  name: string;
}

/**
 * Work authorization status
 */
export interface RightToWork {
  /** Work rights status (e.g., "Singapore Citizen", "Australian PR", "Employment Pass Holder") */
  name: string;
}

/**
 * Expected salary range
 */
export interface ExpectedSalary {
  /** Currency code (e.g., "SGD", "AUD", "MYR") */
  currency: string;
  /** Minimum salary expectation (e.g., "80,000") */
  minimumSalaryValue: string;
  /** Maximum salary expectation (e.g., "100,000") */
  maximumSalaryValue?: string;
  /** Salary frequency (e.g., "annual", "monthly") */
  frequency?: string;
}

/**
 * Technical or professional skill
 */
export interface Skill {
  /** Skill name (e.g., "IFRS", "SAP", "Fuji NXT") */
  name: string;
}

/**
 * Fit score type - determines if candidate should show "High Fit" badge
 */
export type FitScore = 'high' | 'good' | 'standard';

/**
 * Candidate status badge types (using Braid Badge tones)
 */
export type CandidateStatus =
  | 'lookingNow' // Green badge - actively looking
  | 'popular' // Promote tone - high engagement
  | 'external' // Neutral tone - external source
  | 'potentialFit' // Info tone - AI suggested
  | 'followedBy' // Caution tone - relationship indicator
  | 'userRecruiter' // Critical tone - special flag
  | 'applied' // Positive tone - has applied
  | 'viewed4' // Positive tone - viewed 4 times
  | 'viewed5' // Positive tone - viewed 5 times
  | 'viewedOnce'; // Neutral tone - viewed ad once

/**
 * High fit reason types - why the candidate is a high fit
 */
export type HighFitReason = 'skills' | 'transferable';

/**
 * Candidate intent level - determines which buttons to show
 */
export type CandidateIntent = 'applied' | 'highIntent' | 'potential';

/**
 * Activity status for candidates
 */
export interface ActivityStatus {
  /** Last activity timestamp (e.g., "Updated 7 days ago") */
  lastActivity: string;
  /** Application/engagement action (e.g., "Applied 8/10", "Replied 1 wk") */
  action?: string;
  /** Current status context (e.g., "Open to opportunities", "Not actively looking") */
  context?: string;
}

/**
 * Relationship context between candidate and company/user
 */
export interface RelationshipContext {
  /** Whether candidate follows the company */
  followsCompany: boolean;
  /** Whether candidate follows the user */
  followsYou: boolean;
  /** Date when candidate saved/starred the role */
  savedDate?: string;
  /** Internal company note/flag */
  internalNote?: string;
}

export interface Candidate {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  /** Bio or professional summary (1-2 sentences) */
  bio?: string;
  /** High fit reason (if fitScore is 'high') - displays as "+ High fit - Skills" */
  highFitReason?: HighFitReason;
  /** Status badges for this candidate */
  statusBadges?: CandidateStatus[];
  /** Intent level - determines button configuration */
  candidateIntent?: CandidateIntent;
  /** Number of times candidate viewed the job ad */
  viewedCount?: number;
  /** Application source (e.g., "via SEEK") */
  applicationSource?: string;
  /** Activity tracking */
  activity?: ActivityStatus;
  /** Relationship indicators */
  relationship?: RelationshipContext;
  /** @deprecated Use workExperience array instead */
  mostRecentJobTitle?: string;
  /** @deprecated Use workExperience array instead */
  mostRecentCompanyName?: string;
  /** @deprecated Use workExperience array instead */
  mostRecentRoleMonths?: number;
  /** Array of work experience entries, sorted by most recent first */
  workExperience: WorkExperience[];
  appliedDate: string;
  /** Application time in HH:mm format (e.g., "14:30") */
  appliedTime: string;
  /** Whether the application is new (applied within last 24 hours) */
  isNew: boolean;
  bucket: string;
  isRead: boolean;
  submission: {
    roleRequirements: RoleRequirement[];
  };
  attachments: Attachment[];
  state: string;
  previousApplicationCount?: number;
  noteCount: number;
  emailCount: number;
  prospectCount: number;
  /** Star rating (integer 1-5, or 0 for no rating) */
  rating: number;
  verifications: unknown[];
  source: number;
  /** Industry classification (e.g., "Technology", "Finance & Accounting", "Healthcare") */
  industry: string;
  /** Notice period (e.g., "Immediately", "2 weeks", "1 month", "3 months") */
  noticePeriod: string;
  /** Total years of professional experience (calculated from workExperience) */
  totalYearsExperience: number;
  /** Average tenure per role in months (job stability indicator) */
  averageTenureMonths: number;
  /** Fit score determining "High Fit" badge display */
  fitScore: FitScore;
  profile: {
    homeLocation: Array<{ suburb: string; state: string }>;
    workHistory: unknown[];
    education: Education[];
    licences: Licence[];
    skills: Skill[];
    rightsToWork: RightToWork[];
    expectedSalaries: ExpectedSalary[];
  };
  matchedQualities: {
    hasError: boolean;
  };
  highlights?: Highlight[];
}

/**
 * Color schemes for candidate avatars
 */
export const colorSchemes: ColorScheme[] = [
  { foreground: '#095863', background: '#BEEFF3' },
  { foreground: '#0A5435', background: '#C1EDE1' },
  { foreground: '#241A83', background: '#D8D0FA' },
  { foreground: '#945B07', background: '#FEF0BC' },
  { foreground: '#125113', background: '#C8EDC8' },
  { foreground: '#1C2330', background: '#D2D7DF' },
  { foreground: '#76002C', background: '#F8B1DC' },
  { foreground: '#020F30', background: '#B6C7E0' },
];

/**
 * Default bucket counts for a new job listing
 */
export const defaultBucketCounts: BucketCounts = {
  New: 0,
  Inbox: 0,
  Prescreen: 0,
  Shortlist: 0,
  Interview: 0,
  Offer: 0,
  Accept: 0,
  NotSuitable: 0,
  Total: 0,
};

/**
 * Calculate bucket counts from a candidate array
 */
export function calculateBucketCounts(candidates: Candidate[]): BucketCounts {
  const counts: BucketCounts = { ...defaultBucketCounts };

  for (const candidate of candidates) {
    const bucket = candidate.bucket.toUpperCase();
    switch (bucket) {
      case 'NEW':
        counts.New++;
        break;
      case 'INBOX':
        counts.Inbox++;
        break;
      case 'PRESCREEN':
        counts.Prescreen++;
        break;
      case 'SHORTLIST':
        counts.Shortlist++;
        break;
      case 'INTERVIEW':
        counts.Interview++;
        break;
      case 'OFFER':
        counts.Offer++;
        break;
      case 'ACCEPT':
        counts.Accept++;
        break;
      case 'NOTSUITABLE':
      case 'NOT_SUITABLE':
        counts.NotSuitable++;
        break;
    }
    counts.Total++;
  }

  return counts;
}
