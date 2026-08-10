/**
 * Standardized screening questions and answers for candidate datasets.
 * These define the possible questions and answer options that can appear in datasets.
 */

import type { AnswerSentiment } from './types';

export interface ScreeningQuestion {
  id: string;
  text: string;
  answerType: 'SingleSelect' | 'MultiSelect';
  answers: ScreeningAnswer[];
}

export interface ScreeningAnswer {
  text: string;
  isPreferred: boolean;
  /**
   * Default sentiment for this answer option:
   * - 'verified': Purple hexagon-tick icon (externally verified, highest confidence)
   * - 'positive': Gray tick icon (meets requirements but not verified)
   * - 'negative': No icon (does not meet requirements or not answered)
   */
  defaultSentiment: AnswerSentiment;
}

/**
 * Standard screening questions for accounting roles
 *
 * Sentiment guide:
 * - 'verified': Professional certifications that can be externally verified (CA, ACCA, CPA)
 * - 'positive': Good answers that meet requirements but aren't verifiable externally
 * - 'negative': Does not meet requirements or not answered
 */
export const ACCOUNTING_QUESTIONS: ScreeningQuestion[] = [
  {
    id: 'qualification',
    text: 'Do you hold a professional accounting qualification?',
    answerType: 'SingleSelect',
    answers: [
      // Verified: These are externally verifiable professional certifications
      {
        text: 'CA Singapore - Chartered Accountant',
        isPreferred: true,
        defaultSentiment: 'verified',
      },
      {
        text: 'ACCA - Association of Chartered Certified Accountants',
        isPreferred: true,
        defaultSentiment: 'verified',
      },
      {
        text: 'CPA Australia - Certified Practising Accountant',
        isPreferred: true,
        defaultSentiment: 'verified',
      },
      // Positive: Working towards it is good but not verified
      {
        text: 'Working towards qualification',
        isPreferred: false,
        defaultSentiment: 'positive',
      },
      // Negative: Does not meet requirements
      {
        text: 'No professional qualification',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
      {
        text: 'Not answered',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
    ],
  },
  {
    id: 'experience',
    text: 'How many years of audit and accounting experience do you have?',
    answerType: 'SingleSelect',
    answers: [
      // Positive: Experience claims are self-reported (not externally verifiable)
      {
        text: '8+ years professional accounting experience',
        isPreferred: true,
        defaultSentiment: 'positive',
      },
      {
        text: '5-7 years professional accounting experience',
        isPreferred: true,
        defaultSentiment: 'positive',
      },
      // Negative: Below requirements
      {
        text: '3-5 years accounting experience',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
      {
        text: 'Less than 3 years',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
      {
        text: 'Not answered',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
    ],
  },
  {
    id: 'ifrs',
    text: 'Are you familiar with IFRS and Singapore Financial Reporting Standards?',
    answerType: 'SingleSelect',
    answers: [
      // Positive: Self-reported knowledge (not externally verifiable)
      {
        text: 'Extensive IFRS and SFRS knowledge',
        isPreferred: true,
        defaultSentiment: 'positive',
      },
      {
        text: 'Expert in IFRS and SFRS',
        isPreferred: true,
        defaultSentiment: 'positive',
      },
      // Negative: Below requirements
      {
        text: 'Moderate IFRS knowledge',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
      {
        text: 'Basic IFRS knowledge',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
      {
        text: 'No IFRS knowledge',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
      {
        text: 'Not answered',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
    ],
  },
];

/**
 * Standard screening questions for barista/hospitality roles
 *
 * Sentiment guide:
 * - 'verified': Certifications that can be externally verified (SCA certification)
 * - 'positive': Good answers that meet requirements but aren't verifiable externally
 * - 'negative': Does not meet requirements or not answered
 */
export const BARISTA_QUESTIONS: ScreeningQuestion[] = [
  {
    id: 'experience',
    text: 'How many years of barista experience do you have?',
    answerType: 'SingleSelect',
    answers: [
      // Positive: Self-reported experience
      {
        text: '3+ years professional barista experience',
        isPreferred: true,
        defaultSentiment: 'positive',
      },
      {
        text: '1-3 years barista experience',
        isPreferred: true,
        defaultSentiment: 'positive',
      },
      // Negative: Below requirements
      {
        text: 'Less than 1 year',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
      {
        text: 'No professional experience',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
      {
        text: 'Not answered',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
    ],
  },
  {
    id: 'coffee_knowledge',
    text: 'Do you have specialty coffee knowledge and certifications?',
    answerType: 'SingleSelect',
    answers: [
      // Verified: SCA certification is externally verifiable
      {
        text: 'SCA certified barista',
        isPreferred: true,
        defaultSentiment: 'verified',
      },
      // Positive: Good but not externally verifiable
      {
        text: 'Specialty coffee trained',
        isPreferred: true,
        defaultSentiment: 'positive',
      },
      // Negative: Below requirements
      {
        text: 'Basic coffee knowledge',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
      {
        text: 'No formal training',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
      {
        text: 'Not answered',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
    ],
  },
  {
    id: 'availability',
    text: 'What is your availability?',
    answerType: 'SingleSelect',
    answers: [
      // Positive: Self-reported availability (meets requirements)
      {
        text: 'Full-time availability including weekends',
        isPreferred: true,
        defaultSentiment: 'positive',
      },
      {
        text: 'Full-time weekdays only',
        isPreferred: true,
        defaultSentiment: 'positive',
      },
      // Negative: Does not meet requirements
      {
        text: 'Part-time availability',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
      {
        text: 'Weekends only',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
      {
        text: 'Not answered',
        isPreferred: false,
        defaultSentiment: 'negative',
      },
    ],
  },
];
