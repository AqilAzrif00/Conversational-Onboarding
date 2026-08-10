// @ts-nocheck — Ported prototype; types deferred while Braid APIs evolve.
/* eslint-disable -- verbatim FY27 prototype port */
import {
  Accordion,
  AccordionItem,
  Actions,
  Badge,
  Bleed,
  Box,
  Button,
  ButtonIcon,
  Card,
  Checkbox,
  CheckboxStandalone,
  Column,
  Columns,
  Disclosure,
  Divider,
  Drawer,
  Heading,
  Hidden,
  IconArrow,
  IconChevron,
  IconCompose,
  IconDocument,
  IconEducation,
  IconEnlarge,
  IconFilter,
  IconHelp,
  IconHistory,
  IconLocation,
  IconMail,
  IconMoney,
  IconNote,
  IconPersonAdd,
  IconRenderer,
  IconResume,
  IconRocket,
  IconSearch,
  IconSettings,
  IconSkills,
  IconSort,
  IconStar,
  IconThumb,
  IconTick,
  Inline,
  MenuItem,
  MenuItemDivider,
  MenuItemLink,
  MenuRenderer,
  OverflowMenu,
  Page,
  PageBlock,
  Secondary,
  Spread,
  Stack,
  Strong,
  Tab,
  Tabs,
  TabsProvider,
  Tag,
  Text,
  TextDropdown,
  TextField,
  TextLink,
  TooltipRenderer,
  useResponsiveValue,
} from 'braid-design-system';
import { vars } from 'braid-design-system/css';
import { useEffect, useMemo, useState } from 'react';

import { EmployerHeader } from './EmployerHeader.js';
import { HighFitBadge } from './HighFitBadge.js';

// Import candidate types and data from the data layer
import {
  type Candidate,
  type BucketCounts,
  type Question,
  type DatasetKey,
  colorSchemes,
  datasets,
  getDatasetKeys,
  calculateBucketCounts,
} from '../data/candidates';

/** Dataset display names for the picker UI */
const datasetLabels: Record<DatasetKey, string> = {
  default: 'Default (2 candidates)',
  baristaHongKong: 'Barista - Hong Kong (150)',
  seniorAccountantSingapore: 'Senior Accountant - Singapore (50)',
  warehouseWorkerMalaysia: 'Warehouse Worker - Malaysia (100)',
  seniorNurseHongKong: 'Senior Nurse - Hong Kong (25)',
  entryDataAnalystSingapore: 'Entry Data Analyst - Singapore (15)',
  midSoftwareEngineerHongKong: 'Mid-Level Software Engineer - Hong Kong (25)',
  seniorNurseNewZealand: 'Senior Registered Nurse - New Zealand (10)',
  entryBaristaAustralia: 'Barista - Australia (3)',
  midDataAnalystPhilippines: 'Mid-Level Data Analyst - Philippines (4)',
  midProductManagerSingapore: 'Mid-Level Product Manager - Singapore (2)',
  seniorBaristaNewZealand: 'Senior Barista - New Zealand (3)',
  seniorWarehouseWorkerNewZealand: 'Senior Warehouse Worker - New Zealand (3)',
  entryBaristaSingapore: 'Entry-Level Barista - Singapore (2)',
  seniorWarehouseWorkerMalaysia: 'Senior Warehouse Worker - Malaysia (5)',
  seniorSoftwareEngineerSingapore: 'Senior Software Engineer - Singapore (100)',
  entryCustomerServiceIndonesia: 'Entry Customer Service Rep - Indonesia (100)',
  entryChemicalEngineerMalaysia: 'Entry Chemical Engineer - Malaysia (7)',
  warehouseWorkerSydneyMelbourne: 'Warehouse Worker - Sydney/Melbourne (12)',
  entryCustomerServiceAustralia: 'Entry Customer Service Rep - Australia (5)',
  midDataAnalystSingapore: 'Mid-Level Data Analyst - Singapore (25)',
  seniorBaristaIndonesia: 'Senior Barista - Indonesia (100)',
};

const datasetJobTitles: Record<DatasetKey, string> = {
  default: 'Project Manager',
  baristaHongKong: 'Barista',
  seniorAccountantSingapore: 'Senior Accountant',
  warehouseWorkerMalaysia: 'Warehouse Worker',
  seniorNurseHongKong: 'Senior Registered Nurse',
  entryDataAnalystSingapore: 'Entry Level Data Analyst',
  midSoftwareEngineerHongKong: 'Software Engineer',
  seniorNurseNewZealand: 'Senior Registered Nurse',
  entryBaristaAustralia: 'Barista',
  midDataAnalystPhilippines: 'Data Analyst',
  midProductManagerSingapore: 'Product Manager',
  seniorBaristaNewZealand: 'Senior Barista',
  seniorWarehouseWorkerNewZealand: 'Senior Warehouse Worker',
  entryBaristaSingapore: 'Barista',
  seniorWarehouseWorkerMalaysia: 'Senior Warehouse Worker',
  seniorSoftwareEngineerSingapore: 'Senior Software Engineer',
  entryCustomerServiceIndonesia: 'Customer Service Representative',
  entryChemicalEngineerMalaysia: 'Chemical Engineer',
  warehouseWorkerSydneyMelbourne: 'Warehouse Worker',
  entryCustomerServiceAustralia: 'Customer Service Representative',
  midDataAnalystSingapore: 'Data Analyst',
  seniorBaristaIndonesia: 'Senior Barista',
};

const initialBucketCounts: BucketCounts = {
  New: 2,
  Inbox: 7,
  Prescreen: 1,
  Shortlist: 5,
  Interview: 0,
  Offer: 0,
  Accept: 0,
  NotSuitable: 2,
  Total: 15,
};

const initialQuestions: Question[] = [
  {
    text: 'Which of the following statements best describes your right to work in Australia?',
    statement: 'Preferred work rights in Australia',
    essential: false,
    order: 1,
    answerType: 'SingleSelect',
    answers: [
      {
        text: "I'm an Australian citizen",
        isPreferred: true,
        order: 1,
        count: 1,
      },
      {
        text: "I'm a permanent resident and/or NZ citizen",
        isPreferred: true,
        order: 2,
        count: 2,
      },
      {
        text: 'I have a family/partner visa with no restrictions',
        isPreferred: false,
        order: 3,
        count: 7,
      },
    ],
    hirerExperience: { controlType: 'Default', selectionType: 'Answers' },
  },
];

interface EmployerFooterProps {
  dropdown1: string;
  dropdown2: string;
  onDropdown1Change: (value: string) => void;
  onDropdown2Change: (value: string) => void;
}

function EmployerFooter({
  dropdown1,
  dropdown2,
  onDropdown1Change,
  onDropdown2Change,
}: EmployerFooterProps) {
  return (
    <Box paddingX={{ mobile: 'xsmall', desktop: 'gutter' }}>
      <Stack space="small" align="center">
        <Inline space="xsmall" align="center">
          <Text weight="strong" size="small">
            About SEEK
          </Text>
          <Text>|</Text>
          <Text weight="strong" size="small">
            <TextDropdown
              label="Options"
              value={dropdown1}
              onChange={(value) => onDropdown1Change(value)}
              options={['International partners', 'Option 2', 'Option 3']}
            />
          </Text>
          <Text>|</Text>
          <Text weight="strong" size="small">
            <TextDropdown
              label="Options"
              value={dropdown2}
              onChange={(value) => onDropdown2Change(value)}
              options={['Partner services', 'Option 2', 'Option 3']}
            />
          </Text>
          <Text>|</Text>
          <Text weight="strong" size="small">
            Privacy
          </Text>
          <Text>|</Text>
          <Text weight="strong" size="small">
            Protect yourself online
          </Text>
          <Text>|</Text>
          <Text weight="strong" size="small">
            Terms & conditions
          </Text>
          <Text>|</Text>
          <Text weight="strong" size="small">
            Contact us <TextLink>1300 658 700</TextLink>
          </Text>
          <Text>|</Text>
          <Text weight="strong" size="small">
            SEEK jobs site
          </Text>
        </Inline>
        <Text size="small">© SEEK 2023. All rights reserved.</Text>
      </Stack>
    </Box>
  );
}

/**
 * Format work experience duration for display
 * @param durationMonths - Total duration in months
 * @returns Formatted string like "3 years 9 months" (no dates, no parentheses)
 */
function formatWorkExperienceDuration(durationMonths: number): string {
  const years = Math.floor(durationMonths / 12);
  const months = durationMonths % 12;

  const yearText = years === 1 ? '1 year' : years > 0 ? `${years} years` : '';
  const monthText =
    months === 1 ? '1 month' : months > 0 ? `${months} months` : '';

  if (yearText && monthText) {
    return `${yearText} ${monthText}`;
  } else if (yearText) {
    return yearText;
  } else if (monthText) {
    return monthText;
  }

  return '';
}

// LocalStorage key for persisting candidate bucket changes
const BUCKET_CHANGES_KEY = 'candidate-bucket-changes';

// Load persisted bucket changes from localStorage
function loadBucketChanges(): Record<string, Record<number, string>> {
  try {
    const stored = localStorage.getItem(BUCKET_CHANGES_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

// Save bucket changes to localStorage
function saveBucketChanges(changes: Record<string, Record<number, string>>) {
  try {
    localStorage.setItem(BUCKET_CHANGES_KEY, JSON.stringify(changes));
  } catch {
    // Ignore localStorage errors
  }
}

// Apply persisted bucket changes to candidates
function applyBucketChanges(
  candidates: Candidate[],
  datasetKey: string,
): Candidate[] {
  const allChanges = loadBucketChanges();
  const datasetChanges = allChanges[datasetKey] || {};

  if (Object.keys(datasetChanges).length === 0) {
    return candidates;
  }

  return candidates.map((c) => {
    const newBucket = datasetChanges[c.id];
    return newBucket ? { ...c, bucket: newBucket } : c;
  });
}

// Format notice period to weeks
function formatNoticePeriod(noticePeriod: string): string {
  const map: Record<string, string> = {
    Immediately: 'Immediately',
    '2 weeks': '2 weeks',
    '1 month': '4 weeks',
    '2 months': '8 weeks',
    '3 months': '12 weeks',
  };
  return map[noticePeriod] || noticePeriod;
}

// Format months to years and months
function formatTenure(months: number): string {
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (years === 0) {
    return `${remainingMonths} ${remainingMonths === 1 ? 'month' : 'months'}`;
  }
  if (remainingMonths === 0) {
    return `${years} ${years === 1 ? 'year' : 'years'}`;
  }
  return `${years} ${years === 1 ? 'year' : 'years'} ${remainingMonths} ${remainingMonths === 1 ? 'month' : 'months'}`;
}

export function Page3() {
  const responsiveValue = useResponsiveValue();

  const [avatarSize] = useState(54);
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [filterColumnWidth] = useState('400px');
  const [filterColumnGutter] = useState<'medium'>('medium');
  const [selectedCandidates, setSelectedCandidates] = useState<number[]>([]);
  const [activeStatus, setActiveStatus] = useState<string>('INBOX');
  const [questions] = useState<Question[]>(initialQuestions);
  const [selectedDataset, setSelectedDataset] = useState<DatasetKey>('default');
  const [candidates, setCandidates] = useState<Candidate[]>(() =>
    applyBucketChanges(datasets.default, 'default'),
  );
  const [datasetPickerOpen, setDatasetPickerOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCards, setExpandedCards] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<string, Set<string>>
  >({});
  const [selectedEducationLevels, setSelectedEducationLevels] = useState<
    Set<string>
  >(new Set());
  const [selectedNoticePeriods, setSelectedNoticePeriods] = useState<
    Set<string>
  >(new Set());
  const [selectedJobStability, setSelectedJobStability] = useState<Set<string>>(
    new Set(),
  );
  const [selectedWorkRights, setSelectedWorkRights] = useState<Set<string>>(
    new Set(),
  );
  const [selectedYearsExp, setSelectedYearsExp] = useState<Set<string>>(
    new Set(),
  );
  const [selectedIndustries, setSelectedIndustries] = useState<Set<string>>(
    new Set(),
  );
  const [selectedSources, setSelectedSources] = useState<Set<string>>(
    new Set(),
  );
  const [selectedMainTab, setSelectedMainTab] = useState<
    'applications' | 'recommended' | 'potential' | 'notes'
  >('applications');
  const [activePotentialStatus, setActivePotentialStatus] = useState<
    string | null
  >(null);

  // Calculate bucket counts for Applications tab (applied + sourced-invited candidates)
  const bucketCounts = useMemo(
    () =>
      calculateBucketCounts(
        candidates.filter(
          (c) => c.source !== 1 || c.bucket.toUpperCase() === 'SHORTLIST',
        ),
      ),
    [candidates],
  );

  // Build question structure from dataset with answer counts
  const screeningQuestionsFromDataset = useMemo(() => {
    const questionMap = new Map<string, { answers: Map<string, number> }>();

    candidates.forEach((candidate) => {
      candidate.submission.roleRequirements.forEach((rr) => {
        if (!questionMap.has(rr.question)) {
          questionMap.set(rr.question, { answers: new Map() });
        }
        const answerText = rr.rrAnswers[0]?.text || 'Not answered';
        const currentCount =
          questionMap.get(rr.question)!.answers.get(answerText) || 0;
        questionMap.get(rr.question)!.answers.set(answerText, currentCount + 1);
      });
    });

    return Array.from(questionMap.entries()).map(([question, data]) => ({
      question,
      answers: Array.from(data.answers.entries())
        .map(([text, count]) => ({ text, count }))
        .sort((a, b) => b.count - a.count), // Sort by count descending
    }));
  }, [candidates]);

  // Extract education levels from dataset
  const educationLevelsFromDataset = useMemo(() => {
    const levels = new Map<string, number>();
    candidates.forEach((c) => {
      c.profile?.education?.forEach((edu) => {
        const level = edu.name.split(' ')[0]; // Extract first word (Bachelor, Master, Diploma, etc.)
        levels.set(level, (levels.get(level) || 0) + 1);
      });
    });
    return Array.from(levels.entries())
      .map(([level, count]) => ({ level, count }))
      .sort((a, b) => b.count - a.count);
  }, [candidates]);

  // Extract notice periods from dataset
  const noticePeriodsFromDataset = useMemo(() => {
    const periods = new Map<string, number>();
    candidates.forEach((c) => {
      if (c.noticePeriod) {
        const formatted = formatNoticePeriod(c.noticePeriod);
        periods.set(formatted, (periods.get(formatted) || 0) + 1);
      }
    });
    return Array.from(periods.entries())
      .map(([period, count]) => ({ period, count }))
      .sort((a, b) => {
        const order = [
          'Immediately',
          '2 weeks',
          '4 weeks',
          '8 weeks',
          '12 weeks',
        ];
        return order.indexOf(a.period) - order.indexOf(b.period);
      });
  }, [candidates]);

  // Extract job stability ranges from dataset
  const jobStabilityFromDataset = useMemo(() => {
    const ranges = new Map<string, number>();
    candidates.forEach((c) => {
      if (c.averageTenureMonths !== undefined) {
        let range: string;
        if (c.averageTenureMonths < 18) {
          range = 'Job Hopper (<18 months)';
        } else if (c.averageTenureMonths <= 36) {
          range = 'Moderate (18-36 months)';
        } else {
          range = 'Stable (36+ months)';
        }
        ranges.set(range, (ranges.get(range) || 0) + 1);
      }
    });
    return Array.from(ranges.entries())
      .map(([range, count]) => ({ range, count }))
      .sort((a, b) => {
        const order = [
          'Job Hopper (<18 months)',
          'Moderate (18-36 months)',
          'Stable (36+ months)',
        ];
        return order.indexOf(a.range) - order.indexOf(b.range);
      });
  }, [candidates]);

  // Extract work rights from dataset
  const workRightsFromDataset = useMemo(() => {
    const rights = new Map<string, number>();
    candidates.forEach((c) => {
      c.profile?.rightsToWork?.forEach((right) => {
        rights.set(right.name, (rights.get(right.name) || 0) + 1);
      });
    });
    return Array.from(rights.entries())
      .map(([right, count]) => ({ right, count }))
      .sort((a, b) => b.count - a.count);
  }, [candidates]);

  // Extract years of experience ranges from dataset
  const yearsExpFromDataset = useMemo(() => {
    const ranges = new Map<string, number>();
    candidates.forEach((c) => {
      if (c.totalYearsExperience !== undefined) {
        let range: string;
        if (c.totalYearsExperience <= 2) {
          range = '0-2 years';
        } else if (c.totalYearsExperience <= 5) {
          range = '3-5 years';
        } else if (c.totalYearsExperience <= 10) {
          range = '6-10 years';
        } else {
          range = '10+ years';
        }
        ranges.set(range, (ranges.get(range) || 0) + 1);
      }
    });
    return Array.from(ranges.entries())
      .map(([range, count]) => ({ range, count }))
      .sort((a, b) => {
        const order = ['0-2 years', '3-5 years', '6-10 years', '10+ years'];
        return order.indexOf(a.range) - order.indexOf(b.range);
      });
  }, [candidates]);

  // Extract industries from dataset
  const industriesFromDataset = useMemo(() => {
    const industries = new Map<string, number>();
    candidates.forEach((c) => {
      if (c.industry) {
        industries.set(c.industry, (industries.get(c.industry) || 0) + 1);
      }
    });
    return Array.from(industries.entries())
      .map(([industry, count]) => ({ industry, count }))
      .sort((a, b) => b.count - a.count);
  }, [candidates]);

  // Source counts scoped to the Applications pool (applied + sourced-invited)
  const sourcesForApplications = useMemo(() => {
    const appliedCount = candidates.filter((c) => c.source !== 1).length;
    const sourcedInvitedCount = candidates.filter(
      (c) => c.source === 1 && c.bucket.toUpperCase() === 'SHORTLIST',
    ).length;
    const result: Array<{ source: string; count: number }> = [];
    if (appliedCount > 0) {
      result.push({ source: 'Applied', count: appliedCount });
    }
    if (sourcedInvitedCount > 0) {
      result.push({
        source: 'Sourced via Talent Search',
        count: sourcedInvitedCount,
      });
    }
    return result;
  }, [candidates]);

  // Calculate matched screening questions for a candidate
  const calculateMatchedQuestions = (
    candidate: Candidate,
  ): { matched: number; total: number } => {
    const requirements = candidate.submission.roleRequirements;
    const total = requirements.length;
    const matched = requirements.filter(
      (rr) => rr.rrAnswers[0]?.text && rr.rrAnswers[0].text !== 'Not answered',
    ).length;
    return { matched, total };
  };

  // Update candidates when dataset changes
  const handleDatasetChange = (datasetKey: DatasetKey) => {
    setSelectedDataset(datasetKey);
    setCandidates(applyBucketChanges(datasets[datasetKey], datasetKey));
    setSelectedCandidates([]); // Clear selection when switching datasets
    setActiveStatus('INBOX'); // Reset to INBOX
    setSelectedAnswers({}); // Clear answer filters
    setSelectedEducationLevels(new Set());
    setSelectedNoticePeriods(new Set());
    setSelectedJobStability(new Set());
    setSelectedWorkRights(new Set());
    setSelectedYearsExp(new Set());
    setSelectedIndustries(new Set());
    setSelectedSources(new Set());
    setActivePotentialStatus(null);
    setDatasetPickerOpen(false); // Close the drawer after selection
  };

  // Update candidate bucket and persist to localStorage
  const updateCandidateBucket = (candidateId: number, newBucket: string) => {
    const updatedCandidates = candidates.map((c) =>
      c.id === candidateId ? { ...c, bucket: newBucket } : c,
    );
    setCandidates(updatedCandidates);

    // Persist to localStorage
    const allChanges = loadBucketChanges();
    if (!allChanges[selectedDataset]) {
      allChanges[selectedDataset] = {};
    }
    allChanges[selectedDataset][candidateId] = newBucket;
    saveBucketChanges(allChanges);
  };

  // Filter candidates based on active status and all selected filters
  const filteredCandidates = useMemo(() => {
    // Applications tab: applied candidates (source !== 1) + sourced candidates invited to apply (source === 1, SHORTLIST)
    let result = candidates.filter(
      (c) => c.source !== 1 || c.bucket.toUpperCase() === 'SHORTLIST',
    );

    // Filter by source (Applied vs Sourced via Talent Search)
    if (selectedSources.size > 0) {
      result = result.filter((c) => {
        const label = c.source === 1 ? 'Sourced via Talent Search' : 'Applied';
        return selectedSources.has(label);
      });
    }

    // Filter by active status — sourced-invited candidates bypass this since they
    // entered Applications via invitation, not the standard pipeline
    if (activeStatus) {
      result = result.filter(
        (c) => c.source === 1 || c.bucket.toUpperCase() === activeStatus,
      );
    }

    // Filter by selected screening question answers
    if (Object.keys(selectedAnswers).length > 0) {
      result = result.filter((candidate) =>
        Object.entries(selectedAnswers).every(([question, answers]) => {
          if (answers.size === 0) {
            return true;
          }

          const candidateAnswer = candidate.submission.roleRequirements.find(
            (rr) => rr.question === question,
          )?.rrAnswers[0]?.text;

          return candidateAnswer && answers.has(candidateAnswer);
        }),
      );
    }

    // Filter by education level
    if (selectedEducationLevels.size > 0) {
      result = result.filter((c) =>
        c.profile?.education?.some((edu) => {
          const level = edu.name.split(' ')[0];
          return selectedEducationLevels.has(level);
        }),
      );
    }

    // Filter by notice period
    if (selectedNoticePeriods.size > 0) {
      result = result.filter((c) => {
        const formatted = formatNoticePeriod(c.noticePeriod);
        return selectedNoticePeriods.has(formatted);
      });
    }

    // Filter by job stability
    if (selectedJobStability.size > 0) {
      result = result.filter((c) => {
        let range: string;
        if (c.averageTenureMonths < 18) {
          range = 'Job Hopper (<18 months)';
        } else if (c.averageTenureMonths <= 36) {
          range = 'Moderate (18-36 months)';
        } else {
          range = 'Stable (36+ months)';
        }
        return selectedJobStability.has(range);
      });
    }

    // Filter by work rights
    if (selectedWorkRights.size > 0) {
      result = result.filter((c) =>
        c.profile?.rightsToWork?.some((right) =>
          selectedWorkRights.has(right.name),
        ),
      );
    }

    // Filter by years of experience
    if (selectedYearsExp.size > 0) {
      result = result.filter((c) => {
        let range: string;
        if (c.totalYearsExperience <= 2) {
          range = '0-2 years';
        } else if (c.totalYearsExperience <= 5) {
          range = '3-5 years';
        } else if (c.totalYearsExperience <= 10) {
          range = '6-10 years';
        } else {
          range = '10+ years';
        }
        return selectedYearsExp.has(range);
      });
    }

    // Filter by industry
    if (selectedIndustries.size > 0) {
      result = result.filter((c) => selectedIndustries.has(c.industry));
    }

    return result;
  }, [
    candidates,
    activeStatus,
    selectedAnswers,
    selectedEducationLevels,
    selectedNoticePeriods,
    selectedJobStability,
    selectedWorkRights,
    selectedYearsExp,
    selectedIndustries,
    selectedSources,
  ]);

  // Potential Candidates tab (sourced, source: 1) with simplified status filter
  const filteredPotentialCandidates = useMemo(() => {
    let result = candidates.filter((c) => c.source === 1);

    if (activePotentialStatus === 'SHORTLIST') {
      result = result.filter((c) => c.bucket.toUpperCase() === 'SHORTLIST');
    } else if (activePotentialStatus === 'NOTSUITABLE') {
      result = result.filter((c) => c.bucket.toUpperCase() === 'NOTSUITABLE');
    }

    if (selectedEducationLevels.size > 0) {
      result = result.filter((c) =>
        c.profile?.education?.some((edu) =>
          selectedEducationLevels.has(edu.name.split(' ')[0]),
        ),
      );
    }
    if (selectedNoticePeriods.size > 0) {
      result = result.filter((c) =>
        selectedNoticePeriods.has(formatNoticePeriod(c.noticePeriod)),
      );
    }
    if (selectedJobStability.size > 0) {
      result = result.filter((c) => {
        const r =
          c.averageTenureMonths < 18
            ? 'Job Hopper (<18 months)'
            : c.averageTenureMonths <= 36
              ? 'Moderate (18-36 months)'
              : 'Stable (36+ months)';
        return selectedJobStability.has(r);
      });
    }
    if (selectedWorkRights.size > 0) {
      result = result.filter((c) =>
        c.profile?.rightsToWork?.some((r) => selectedWorkRights.has(r.name)),
      );
    }
    if (selectedYearsExp.size > 0) {
      result = result.filter((c) => {
        const r =
          c.totalYearsExperience <= 2
            ? '0-2 years'
            : c.totalYearsExperience <= 5
              ? '3-5 years'
              : c.totalYearsExperience <= 10
                ? '6-10 years'
                : '10+ years';
        return selectedYearsExp.has(r);
      });
    }
    if (selectedIndustries.size > 0) {
      result = result.filter((c) => selectedIndustries.has(c.industry));
    }

    return result;
  }, [
    candidates,
    activePotentialStatus,
    selectedEducationLevels,
    selectedNoticePeriods,
    selectedJobStability,
    selectedWorkRights,
    selectedYearsExp,
    selectedIndustries,
  ]);

  // Simplified bucket counts for Potential Candidates tab
  const potentialBucketCounts = useMemo(() => {
    const all = candidates.filter((c) => c.source === 1);
    return {
      all: all.length,
      invited: all.filter((c) => c.bucket.toUpperCase() === 'SHORTLIST').length,
      notAFit: all.filter((c) => c.bucket.toUpperCase() === 'NOTSUITABLE')
        .length,
    };
  }, [candidates]);

  // Recommended tab: high-fit sourced candidates (subset of Potential)
  const filteredRecommendedCandidates = useMemo(() => {
    let result = candidates.filter(
      (c) => c.source === 1 && c.fitScore === 'high',
    );

    if (selectedEducationLevels.size > 0) {
      result = result.filter((c) =>
        c.profile?.education?.some((edu) =>
          selectedEducationLevels.has(edu.name.split(' ')[0]),
        ),
      );
    }
    if (selectedNoticePeriods.size > 0) {
      result = result.filter((c) =>
        selectedNoticePeriods.has(formatNoticePeriod(c.noticePeriod)),
      );
    }
    if (selectedJobStability.size > 0) {
      result = result.filter((c) => {
        const r =
          c.averageTenureMonths < 18
            ? 'Job Hopper (<18 months)'
            : c.averageTenureMonths <= 36
              ? 'Moderate (18-36 months)'
              : 'Stable (36+ months)';
        return selectedJobStability.has(r);
      });
    }
    if (selectedWorkRights.size > 0) {
      result = result.filter((c) =>
        c.profile?.rightsToWork?.some((r) => selectedWorkRights.has(r.name)),
      );
    }
    if (selectedYearsExp.size > 0) {
      result = result.filter((c) => {
        const r =
          c.totalYearsExperience <= 2
            ? '0-2 years'
            : c.totalYearsExperience <= 5
              ? '3-5 years'
              : c.totalYearsExperience <= 10
                ? '6-10 years'
                : '10+ years';
        return selectedYearsExp.has(r);
      });
    }
    if (selectedIndustries.size > 0) {
      result = result.filter((c) => selectedIndustries.has(c.industry));
    }

    return result;
  }, [
    candidates,
    selectedEducationLevels,
    selectedNoticePeriods,
    selectedJobStability,
    selectedWorkRights,
    selectedYearsExp,
    selectedIndustries,
  ]);

  // Total recommended count (unfiltered, for tab badge)
  const recommendedCount = useMemo(
    () =>
      candidates.filter((c) => c.source === 1 && c.fitScore === 'high').length,
    [candidates],
  );

  const [candidateExpansion, setCandidateExpansion] = useState<
    Record<string, boolean>
  >({});
  const [candidateDetailsExpansion, setCandidateDetailsExpansion] = useState<
    Record<string, boolean>
  >({});
  const [dropdown1, setDropdown1] = useState('International partners');
  const [dropdown2, setDropdown2] = useState('Partner services');

  // Initialize filter panel based on viewport size (only on mount)
  useEffect(() => {
    const isDesktop = responsiveValue({ mobile: false, desktop: true });
    if (isDesktop !== null) {
      setFiltersOpen(isDesktop);
    }
  }, []); // Only run on mount

  const Filters = () => (
    <Stack space="large">
      <TextField
        id="search"
        aria-label="search"
        value={searchTerm}
        onChange={(ev) => setSearchTerm(ev.currentTarget.value)}
        placeholder="Search names"
        icon={<IconSearch />}
      />
      {/* Applications tab: pipeline stage filter + source filter */}
      {selectedMainTab === 'applications' ? (
        <>
          <Stack space="small">
            <Text size="small" tone="secondary" weight="medium">
              Status
            </Text>
            <Stack space="none">
              {Object.entries(bucketCounts)
                .filter(
                  ([name]) =>
                    name.toLowerCase() !== 'new' &&
                    name.toLowerCase() !== 'total',
                )
                .map(([name, count]) => {
                  const bucketKey = name.toUpperCase();
                  const isActive = activeStatus === bucketKey;
                  const isDisabled = count === 0;
                  return (
                    <Box key={name}>
                      <style>{`
.bucket:not(.disabled):hover { background: ${vars.backgroundColor.neutralSoft} }
.bucket.active { background: ${vars.backgroundColor.formAccentSoft} }
.bucket:not(.active):hover .count { background: ${vars.backgroundColor.neutralSoftActive} }
.bucket.disabled { cursor: not-allowed; opacity: 0.5; }
`}</style>
                      <Box
                        display="block"
                        component="button"
                        width="full"
                        height="touchable"
                        onClick={
                          !isDisabled
                            ? () => setActiveStatus(bucketKey)
                            : undefined
                        }
                        cursor={
                          !isActive && !isDisabled ? 'pointer' : undefined
                        }
                        className={[
                          'bucket',
                          isActive ? 'active' : null,
                          isDisabled ? 'disabled' : null,
                        ]}
                        borderRadius="standard"
                        paddingX="xsmall"
                        {...(isDisabled && { 'aria-disabled': true })}
                      >
                        <Box
                          display="flex"
                          justifyContent="spaceBetween"
                          alignItems="center"
                        >
                          <Text
                            size="small"
                            tone={
                              isActive
                                ? 'formAccent'
                                : isDisabled
                                  ? 'secondary'
                                  : undefined
                            }
                            weight={isActive ? 'strong' : undefined}
                          >
                            {name === 'NotSuitable' ? 'Not Suitable' : name}
                          </Text>
                          {count > 0 ? (
                            <span
                              style={{ fontVariantNumeric: 'tabular-nums' }}
                            >
                              <Badge
                                tone={isActive ? 'info' : 'neutral'}
                                weight={isActive ? 'strong' : undefined}
                              >
                                {`${count}`}
                              </Badge>
                            </span>
                          ) : null}
                        </Box>
                      </Box>
                    </Box>
                  );
                })}
            </Stack>
          </Stack>

          {/* Source filter — only when both applied and sourced candidates exist in pool */}
          {sourcesForApplications.length > 1 ? (
            <Stack space="small">
              <Text size="small" tone="secondary" weight="medium">
                Source
              </Text>
              <Stack space="none">
                {sourcesForApplications.map(({ source, count }) => (
                  <Box key={source} paddingY="xxsmall">
                    <Columns space="small" alignY="center">
                      <Column>
                        <Checkbox
                          id={`source-${source}`}
                          label={source}
                          size="small"
                          checked={selectedSources.has(source)}
                          onChange={(e) => {
                            const next = new Set(selectedSources);
                            if (e.currentTarget.checked) {
                              next.add(source);
                            } else {
                              next.delete(source);
                            }
                            setSelectedSources(next);
                          }}
                        />
                      </Column>
                      <Column width="content">
                        <Badge tone="neutral">{count.toString()}</Badge>
                      </Column>
                    </Columns>
                  </Box>
                ))}
              </Stack>
            </Stack>
          ) : null}
        </>
      ) : null}

      {/* Potential Candidates tab: simplified status filter */}
      {selectedMainTab === 'potential' ? (
        <Stack space="small">
          <Text size="small" tone="secondary" weight="medium">
            Status
          </Text>
          <Stack space="none">
            {(
              [
                { key: null, label: 'All', count: potentialBucketCounts.all },
                {
                  key: 'SHORTLIST',
                  label: 'Invited to Apply',
                  count: potentialBucketCounts.invited,
                },
                {
                  key: 'NOTSUITABLE',
                  label: 'Not a Fit',
                  count: potentialBucketCounts.notAFit,
                },
              ] as Array<{ key: string | null; label: string; count: number }>
            ).map(({ key, label, count }) => {
              const isActive = activePotentialStatus === key;
              const isDisabled = count === 0 && key !== null;
              return (
                <Box key={label}>
                  <Box
                    display="block"
                    component="button"
                    width="full"
                    height="touchable"
                    onClick={
                      !isDisabled
                        ? () => setActivePotentialStatus(key)
                        : undefined
                    }
                    cursor={!isActive && !isDisabled ? 'pointer' : undefined}
                    className={[
                      'bucket',
                      isActive ? 'active' : null,
                      isDisabled ? 'disabled' : null,
                    ]}
                    borderRadius="standard"
                    paddingX="xsmall"
                    {...(isDisabled && { 'aria-disabled': true })}
                  >
                    <Box
                      display="flex"
                      justifyContent="spaceBetween"
                      alignItems="center"
                    >
                      <Text
                        size="small"
                        tone={
                          isActive
                            ? 'formAccent'
                            : isDisabled
                              ? 'secondary'
                              : undefined
                        }
                        weight={isActive ? 'strong' : undefined}
                      >
                        {label}
                      </Text>
                      <span style={{ fontVariantNumeric: 'tabular-nums' }}>
                        <Badge
                          tone={isActive ? 'info' : 'neutral'}
                          weight={isActive ? 'strong' : undefined}
                        >
                          {`${count}`}
                        </Badge>
                      </span>
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Stack>
        </Stack>
      ) : null}

      {selectedMainTab !== 'notes' ? <Divider /> : null}

      {screeningQuestionsFromDataset.length > 0 ? (
        <Stack space="large">
          <Text size="small" tone="secondary" weight="medium">
            Screening questions{' '}
            <TooltipRenderer
              tooltip={<Text>Filter by screening question responses</Text>}
            >
              {({ triggerProps }) => (
                <Box display="inline" aria-label="Help" {...triggerProps}>
                  <IconHelp tone="secondary" />
                </Box>
              )}
            </TooltipRenderer>
          </Text>
          <Accordion
            size="small"
            weight="regular"
            space="medium"
            dividers={false}
          >
            {screeningQuestionsFromDataset.map((q) => (
              <AccordionItem
                key={q.question}
                label={q.question}
                id={q.question}
              >
                <Stack space="small">
                  {q.answers.map((a, idx) => (
                    <Columns space="small" alignY="center" key={idx}>
                      <Column>
                        <Checkbox
                          id={`answer-${q.question}-${idx}`}
                          label={a.text}
                          size="small"
                          checked={
                            selectedAnswers[q.question]?.has(a.text) || false
                          }
                          onChange={(e) => {
                            const newSelected = { ...selectedAnswers };
                            if (!newSelected[q.question]) {
                              newSelected[q.question] = new Set();
                            }
                            if (e.currentTarget.checked) {
                              newSelected[q.question].add(a.text);
                            } else {
                              newSelected[q.question].delete(a.text);
                              if (newSelected[q.question].size === 0) {
                                delete newSelected[q.question];
                              }
                            }
                            setSelectedAnswers(newSelected);
                          }}
                        />
                      </Column>
                      <Column width="content">
                        <Badge tone="neutral">{a.count.toString()}</Badge>
                      </Column>
                    </Columns>
                  ))}
                </Stack>
              </AccordionItem>
            ))}
          </Accordion>
        </Stack>
      ) : null}

      <Divider />

      {/* Education Filter */}
      {educationLevelsFromDataset.length > 0 ? (
        <Accordion
          size="small"
          weight="strong"
          space="medium"
          dividers={false}
          tone="secondary"
        >
          <AccordionItem label="Education Level" id="education-levels">
            <Stack space="small">
              {educationLevelsFromDataset.map((item, idx) => (
                <Columns space="small" alignY="center" key={idx}>
                  <Column>
                    <Checkbox
                      id={`education-${idx}`}
                      label={item.level}
                      size="small"
                      checked={selectedEducationLevels.has(item.level)}
                      onChange={(e) => {
                        const newSelected = new Set(selectedEducationLevels);
                        if (e.currentTarget.checked) {
                          newSelected.add(item.level);
                        } else {
                          newSelected.delete(item.level);
                        }
                        setSelectedEducationLevels(newSelected);
                      }}
                    />
                  </Column>
                  <Column width="content">
                    <Badge tone="neutral">{item.count.toString()}</Badge>
                  </Column>
                </Columns>
              ))}
            </Stack>
          </AccordionItem>
        </Accordion>
      ) : null}

      {/* Notice Period Filter */}
      {noticePeriodsFromDataset.length > 0 ? (
        <Accordion
          size="small"
          weight="strong"
          space="medium"
          dividers={false}
          tone="secondary"
        >
          <AccordionItem label="Notice Period" id="notice-periods">
            <Stack space="small">
              {noticePeriodsFromDataset.map((item, idx) => (
                <Columns space="small" alignY="center" key={idx}>
                  <Column>
                    <Checkbox
                      id={`notice-${idx}`}
                      label={item.period}
                      size="small"
                      checked={selectedNoticePeriods.has(item.period)}
                      onChange={(e) => {
                        const newSelected = new Set(selectedNoticePeriods);
                        if (e.currentTarget.checked) {
                          newSelected.add(item.period);
                        } else {
                          newSelected.delete(item.period);
                        }
                        setSelectedNoticePeriods(newSelected);
                      }}
                    />
                  </Column>
                  <Column width="content">
                    <Badge tone="neutral">{item.count.toString()}</Badge>
                  </Column>
                </Columns>
              ))}
            </Stack>
          </AccordionItem>
        </Accordion>
      ) : null}

      {/* Job Stability Filter */}
      {jobStabilityFromDataset.length > 0 ? (
        <Accordion
          size="small"
          weight="strong"
          space="medium"
          dividers={false}
          tone="secondary"
        >
          <AccordionItem label="Job Stability" id="job-stability">
            <Stack space="small">
              {jobStabilityFromDataset.map((item, idx) => (
                <Columns space="small" alignY="center" key={idx}>
                  <Column>
                    <Checkbox
                      id={`stability-${idx}`}
                      label={item.range}
                      size="small"
                      checked={selectedJobStability.has(item.range)}
                      onChange={(e) => {
                        const newSelected = new Set(selectedJobStability);
                        if (e.currentTarget.checked) {
                          newSelected.add(item.range);
                        } else {
                          newSelected.delete(item.range);
                        }
                        setSelectedJobStability(newSelected);
                      }}
                    />
                  </Column>
                  <Column width="content">
                    <Badge tone="neutral">{item.count.toString()}</Badge>
                  </Column>
                </Columns>
              ))}
            </Stack>
          </AccordionItem>
        </Accordion>
      ) : null}

      {/* Work Rights Filter */}
      {workRightsFromDataset.length > 0 ? (
        <Accordion
          size="small"
          weight="strong"
          space="medium"
          dividers={false}
          tone="secondary"
        >
          <AccordionItem label="Work Rights" id="work-rights">
            <Stack space="small">
              {workRightsFromDataset.map((item, idx) => (
                <Columns space="small" alignY="center" key={idx}>
                  <Column>
                    <Checkbox
                      id={`rights-${idx}`}
                      label={item.right}
                      size="small"
                      checked={selectedWorkRights.has(item.right)}
                      onChange={(e) => {
                        const newSelected = new Set(selectedWorkRights);
                        if (e.currentTarget.checked) {
                          newSelected.add(item.right);
                        } else {
                          newSelected.delete(item.right);
                        }
                        setSelectedWorkRights(newSelected);
                      }}
                    />
                  </Column>
                  <Column width="content">
                    <Badge tone="neutral">{item.count.toString()}</Badge>
                  </Column>
                </Columns>
              ))}
            </Stack>
          </AccordionItem>
        </Accordion>
      ) : null}

      {/* Years of Experience Filter */}
      {yearsExpFromDataset.length > 0 ? (
        <Accordion
          size="small"
          weight="strong"
          space="medium"
          dividers={false}
          tone="secondary"
        >
          <AccordionItem label="Years of Experience" id="years-exp">
            <Stack space="small">
              {yearsExpFromDataset.map((item, idx) => (
                <Columns space="small" alignY="center" key={idx}>
                  <Column>
                    <Checkbox
                      id={`yoe-${idx}`}
                      label={item.range}
                      size="small"
                      checked={selectedYearsExp.has(item.range)}
                      onChange={(e) => {
                        const newSelected = new Set(selectedYearsExp);
                        if (e.currentTarget.checked) {
                          newSelected.add(item.range);
                        } else {
                          newSelected.delete(item.range);
                        }
                        setSelectedYearsExp(newSelected);
                      }}
                    />
                  </Column>
                  <Column width="content">
                    <Badge tone="neutral">{item.count.toString()}</Badge>
                  </Column>
                </Columns>
              ))}
            </Stack>
          </AccordionItem>
        </Accordion>
      ) : null}

      {/* Industry Filter */}
      {industriesFromDataset.length > 0 ? (
        <Accordion
          size="small"
          weight="strong"
          space="medium"
          dividers={false}
          tone="secondary"
        >
          <AccordionItem label="Industry" id="industries">
            <Stack space="small">
              {industriesFromDataset.map((item, idx) => (
                <Columns space="small" alignY="center" key={idx}>
                  <Column>
                    <Checkbox
                      id={`industry-${idx}`}
                      label={item.industry}
                      size="small"
                      checked={selectedIndustries.has(item.industry)}
                      onChange={(e) => {
                        const newSelected = new Set(selectedIndustries);
                        if (e.currentTarget.checked) {
                          newSelected.add(item.industry);
                        } else {
                          newSelected.delete(item.industry);
                        }
                        setSelectedIndustries(newSelected);
                      }}
                    />
                  </Column>
                  <Column width="content">
                    <Badge tone="neutral">{item.count.toString()}</Badge>
                  </Column>
                </Columns>
              ))}
            </Stack>
          </AccordionItem>
        </Accordion>
      ) : null}
    </Stack>
  );

  const activeCandidates =
    selectedMainTab === 'potential'
      ? filteredPotentialCandidates
      : selectedMainTab === 'recommended'
        ? filteredRecommendedCandidates
        : filteredCandidates;

  const CandidateList = () => (
    <>
      <Divider />
      {activeCandidates.map((c, index) => {
        const candidateKey = `candidate_${c.lastName}${index}`;
        const isExpanded = candidateExpansion[candidateKey] ?? false;

        return (
          <Box key={c.id}>
            <Box background="surface" className="candidate" paddingY="medium">
              <PageBlock width="full">
                <Columns space="xsmall" collapseBelow="tablet">
                  <Column width="content" hideBelow="tablet">
                    <Bleed top="xxsmall" left="xxsmall">
                      <Box
                        className={`select ${
                          selectedCandidates.length > 0 ? 'hasSelected' : ''
                        }`}
                        style={{ height: avatarSize, width: avatarSize }}
                        position="relative"
                        display={{ mobile: 'none', tablet: 'flex' }}
                        alignItems="center"
                        justifyContent="center"
                      >
                        <style>
                          {`
.select.hasSelected .avatar {
opacity: 0;
}
.select:not(.hasSelected):hover .avatar {
opacity: 0;
}
.select:hover .checkbox {
opacity: 1;
}
`}
                        </style>
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          borderRadius="full"
                          overflow="hidden"
                          position="absolute"
                          inset={0}
                          style={{
                            background:
                              colorSchemes[index % colorSchemes.length]
                                .background,
                          }}
                          className="avatar"
                          transition="fast"
                        >
                          <Text weight="strong" size="small">
                            {c.firstName[0]}
                            {c.lastName[0]}
                          </Text>
                        </Box>

                        <Box
                          className="checkbox"
                          opacity={
                            selectedCandidates.length === 0 ? 0 : undefined
                          }
                          transition="fast"
                          display={{ mobile: 'none', tablet: 'block' }}
                        >
                          <Bleed top="xxsmall">
                            <CheckboxStandalone
                              label={`Select ${c.firstName} ${c.lastName}`}
                              checked={selectedCandidates.includes(c.id)}
                              onChange={(ev) => {
                                const newState = selectedCandidates.filter(
                                  (selectedId) => selectedId !== c.id,
                                );
                                setSelectedCandidates(
                                  ev.currentTarget.checked
                                    ? [...newState, c.id]
                                    : newState,
                                );
                              }}
                            />
                          </Bleed>
                        </Box>
                      </Box>
                    </Bleed>
                  </Column>
                  <Column>
                    <Stack space="medium">
                      <Stack space="small">
                        <Columns space="xxsmall">
                          <Column width="content" hideAbove="mobile">
                            <Text size="large">
                              <CheckboxStandalone
                                label={`Select ${c.firstName} ${c.lastName}`}
                                checked={selectedCandidates.includes(c.id)}
                                onChange={(ev) => {
                                  const newState = selectedCandidates.filter(
                                    (selectedId) => selectedId !== c.id,
                                  );
                                  setSelectedCandidates(
                                    ev.currentTarget.checked
                                      ? [...newState, c.id]
                                      : newState,
                                  );
                                }}
                              />
                            </Text>
                          </Column>
                          <Column>
                            <Stack space="small">
                              <Text weight="strong" size="large">
                                {c.firstName} {c.lastName}
                              </Text>
                              {(() => {
                                // Try new workExperience array first, fall back to old fields
                                const latestExperience = c.workExperience?.[0];
                                if (latestExperience) {
                                  return (
                                    <Inline space="xxsmall" alignY="center">
                                      <Text size="standard" weight="medium">
                                        {latestExperience.jobTitle}
                                      </Text>
                                      <Text size="standard">at</Text>
                                      <Text size="standard" weight="medium">
                                        {latestExperience.company}
                                      </Text>
                                      <Text size="standard">
                                        (
                                        {formatWorkExperienceDuration(
                                          latestExperience.durationMonths,
                                        )}
                                        )
                                      </Text>
                                    </Inline>
                                  );
                                } else if (c.mostRecentJobTitle) {
                                  // Backward compatibility
                                  const years = Math.floor(
                                    (c.mostRecentRoleMonths ?? 0) / 12,
                                  );
                                  const months =
                                    (c.mostRecentRoleMonths ?? 0) % 12;
                                  return (
                                    <Text size="small">
                                      {c.mostRecentJobTitle} at{' '}
                                      {c.mostRecentCompanyName} ({years}{' '}
                                      {years === 1 ? 'year' : 'years'}
                                      {months > 0
                                        ? ` ${months} ${months === 1 ? 'month' : 'months'}`
                                        : ''}
                                      )
                                    </Text>
                                  );
                                }
                                return null;
                              })()}
                              {c.fitScore === 'high' || c.isNew ? (
                                <Inline space="xsmall">
                                  {c.fitScore === 'high' ? (
                                    <HighFitBadge label="High Fit" />
                                  ) : null}
                                  {c.isNew ? (
                                    <Badge tone="positive">New</Badge>
                                  ) : null}
                                </Inline>
                              ) : null}
                            </Stack>
                          </Column>
                          <Column width="content">
                            <OverflowMenu label="Options">
                              {c.attachments.some(({ type }) => type === 1) ? (
                                <MenuItem icon={<IconResume />}>
                                  Resumé
                                </MenuItem>
                              ) : null}
                              {c.attachments.some(({ type }) => type === 2) ? (
                                <MenuItem icon={<IconDocument />}>
                                  Cover Letter
                                </MenuItem>
                              ) : null}
                              {c.attachments.some(({ type }) => type === 4) ? (
                                <MenuItem icon={<IconNote />}>
                                  Selection Criteria
                                </MenuItem>
                              ) : null}
                              {c.previousApplicationCount &&
                              c.previousApplicationCount > 0 ? (
                                <MenuItem
                                  icon={<IconHistory />}
                                  id="btnHistory"
                                >
                                  Previous Applications (
                                  {c.previousApplicationCount})
                                </MenuItem>
                              ) : null}
                              {c.noteCount > 0 ? (
                                <MenuItem
                                  icon={<IconCompose />}
                                  id="btnCompose"
                                >
                                  Notes & Attachments ({c.noteCount})
                                </MenuItem>
                              ) : null}
                            </OverflowMenu>
                          </Column>
                        </Columns>
                        {c.profile?.homeLocation.length > 0 ||
                        c.profile?.education.length > 0 ||
                        c.profile?.expectedSalaries.length > 0 ? (
                          <Stack space="small">
                            {c.profile?.homeLocation.length > 0 ? (
                              <Text
                                size="small"
                                tone="secondary"
                                icon={<IconLocation />}
                              >
                                {c.profile.homeLocation[0].suburb}{' '}
                                {c.profile.homeLocation[0].state}
                              </Text>
                            ) : null}
                            {c.profile?.education.length > 0 ? (
                              <Text
                                size="small"
                                tone="secondary"
                                icon={<IconEducation />}
                              >
                                {c.profile.education[0].name}
                              </Text>
                            ) : null}
                            {c.profile?.expectedSalaries.length > 0 ? (
                              <Text
                                size="small"
                                tone="secondary"
                                icon={<IconMoney />}
                              >
                                {c.profile.expectedSalaries[0].currency}{' '}
                                {
                                  c.profile.expectedSalaries[0]
                                    .minimumSalaryValue
                                }
                              </Text>
                            ) : null}
                          </Stack>
                        ) : null}
                      </Stack>

                      {c?.highlights?.length > 0 ? (
                        <Inline space="xsmall">
                          {c?.highlights.map((highlight) => (
                            <Tag
                              key={highlight.name}
                              size="small"
                              icon={highlight.top ? <IconSkills /> : undefined}
                            >
                              {highlight.name}
                            </Tag>
                          ))}
                        </Inline>
                      ) : null}

                      <Text size="small">
                        <Disclosure
                          expandLabel={`Show screening questions (${calculateMatchedQuestions(c).matched}/${calculateMatchedQuestions(c).total} matched)`}
                          collapseLabel={`Hide screening questions (${calculateMatchedQuestions(c).matched}/${calculateMatchedQuestions(c).total} matched)`}
                          weight="weak"
                          space="xsmall"
                          expanded={isExpanded}
                          onToggle={() => {
                            setCandidateExpansion((prev) => ({
                              ...prev,
                              [candidateKey]: !isExpanded,
                            }));
                          }}
                        >
                          <Stack space="xxsmall">
                            {c.submission.roleRequirements.length > 0
                              ? c.submission.roleRequirements.map(
                                  (rr, rrIdx) => {
                                    // Determine sentiment: use explicit sentiment, fall back to isVerified for legacy data
                                    const sentiment =
                                      rr.rrAnswers[0]?.sentiment ??
                                      (rr.rrAnswers[0]?.isVerified
                                        ? 'verified'
                                        : 'negative');

                                    return (
                                      <Columns space="gutter" key={rrIdx}>
                                        <Column>{rr.question}</Column>
                                        <Column width="2/3">
                                          <Box
                                            component="span"
                                            paddingRight="small"
                                          >
                                            {sentiment === 'verified' ? (
                                              // Purple hexagon-tick icon for verified answers
                                              <IconRenderer>
                                                {({ className }) => (
                                                  <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 60.83 67.58"
                                                    focusable="false"
                                                    fill="#4c459c"
                                                    width="16"
                                                    height="17"
                                                    className={className}
                                                    role="img"
                                                    color="#4c459c"
                                                  >
                                                    <title>
                                                      Verified answer
                                                    </title>
                                                    <g>
                                                      <path
                                                        fill="none"
                                                        d="M30.42,0a8.69,8.69,0,0,0-4.31,1.15L4.3,13.74A8.65,8.65,0,0,0,0,21.2V46.38a8.63,8.63,0,0,0,4.3,7.45L26.11,66.42a8.57,8.57,0,0,0,8.61,0L56.53,53.83a8.63,8.63,0,0,0,4.3-7.45V21.2a8.65,8.65,0,0,0-4.3-7.46L34.72,1.15A8.68,8.68,0,0,0,30.42,0Z"
                                                      />
                                                      <path d="M26.83,47.71a.38.38,0,0,1-.29-.09L16,38.85a1.38,1.38,0,0,1-.47-1V28.5a.3.3,0,0,1,.48-.26l10.85,9L52.4,16,32.72,4.61a4.63,4.63,0,0,0-4.61,0L6.3,17.21a4.59,4.59,0,0,0-2.3,4V46.38a4.59,4.59,0,0,0,2.3,4L28.11,63a4.63,4.63,0,0,0,4.61,0l21.81-12.6a4.59,4.59,0,0,0,2.3-4V22.9L27.11,47.62A.37.37,0,0,1,26.83,47.71Z" />
                                                    </g>
                                                  </svg>
                                                )}
                                              </IconRenderer>
                                            ) : sentiment === 'positive' ? (
                                              // Gray tick icon for positive (but not verified) answers
                                              <IconTick tone="secondary" />
                                            ) : (
                                              // No icon for negative answers - empty space for alignment
                                              <Box
                                                component="span"
                                                display="inlineBlock"
                                                style={{
                                                  width: '16px',
                                                  height: '16px',
                                                }}
                                              />
                                            )}
                                          </Box>
                                          {rr.rrAnswers[0]?.text}
                                        </Column>
                                      </Columns>
                                    );
                                  },
                                )
                              : null}
                          </Stack>
                        </Disclosure>
                      </Text>

                      <Text size="small">
                        <Disclosure
                          expandLabel="Show details"
                          collapseLabel="Hide details"
                          weight="weak"
                          space="xsmall"
                          expanded={
                            candidateDetailsExpansion[candidateKey] ?? false
                          }
                          onToggle={() => {
                            setCandidateDetailsExpansion((prev) => ({
                              ...prev,
                              [candidateKey]: !prev[candidateKey],
                            }));
                          }}
                        >
                          <Stack space="xxsmall">
                            {/* Industry */}
                            {c.industry ? (
                              <Columns space="gutter">
                                <Column>Industry</Column>
                                <Column width="2/3">{c.industry}</Column>
                              </Columns>
                            ) : null}

                            {/* Notice Period */}
                            {c.noticePeriod ? (
                              <Columns space="gutter">
                                <Column>Notice Period</Column>
                                <Column width="2/3">
                                  {formatNoticePeriod(c.noticePeriod)}
                                </Column>
                              </Columns>
                            ) : null}

                            {/* Total Years of Experience */}
                            {c.totalYearsExperience !== undefined ? (
                              <Columns space="gutter">
                                <Column>Years of Experience</Column>
                                <Column width="2/3">
                                  {c.totalYearsExperience} years
                                </Column>
                              </Columns>
                            ) : null}

                            {/* Average Tenure (Job Stability) */}
                            {c.averageTenureMonths !== undefined ? (
                              <Columns space="gutter">
                                <Column>Job Stability</Column>
                                <Column width="2/3">
                                  {formatTenure(c.averageTenureMonths)} avg per
                                  role
                                </Column>
                              </Columns>
                            ) : null}

                            {/* Education */}
                            {c.profile?.education &&
                            c.profile.education.length > 0 ? (
                              <Columns space="gutter">
                                <Column>Education</Column>
                                <Column width="2/3">
                                  {c.profile.education.map((edu, idx) => (
                                    <Box key={idx}>
                                      {edu.name}
                                      {edu.institution
                                        ? ` - ${edu.institution}`
                                        : ''}
                                      {edu.year ? ` (${edu.year})` : ''}
                                    </Box>
                                  ))}
                                </Column>
                              </Columns>
                            ) : null}

                            {/* Licences & Certifications */}
                            {c.profile?.licences &&
                            c.profile.licences.length > 0 ? (
                              <Columns space="gutter">
                                <Column>Licences</Column>
                                <Column width="2/3">
                                  {c.profile.licences.map((licence, idx) => (
                                    <Box key={idx}>{licence.name}</Box>
                                  ))}
                                </Column>
                              </Columns>
                            ) : null}

                            {/* Skills */}
                            {c.profile?.skills &&
                            c.profile.skills.length > 0 ? (
                              <Columns space="gutter">
                                <Column>Technical Skills</Column>
                                <Column width="2/3">
                                  {c.profile.skills.map((skill, idx) => (
                                    <Box component="span" key={idx}>
                                      {skill.name}
                                      {idx < c.profile.skills.length - 1
                                        ? ', '
                                        : ''}
                                    </Box>
                                  ))}
                                </Column>
                              </Columns>
                            ) : null}

                            {/* Work Rights */}
                            {c.profile?.rightsToWork &&
                            c.profile.rightsToWork.length > 0 ? (
                              <Columns space="gutter">
                                <Column>Work Rights</Column>
                                <Column width="2/3">
                                  {c.profile.rightsToWork[0].name}
                                </Column>
                              </Columns>
                            ) : null}

                            {/* Expected Salary */}
                            {c.profile?.expectedSalaries &&
                            c.profile.expectedSalaries.length > 0 ? (
                              <Columns space="gutter">
                                <Column>Expected Salary</Column>
                                <Column width="2/3">
                                  {c.profile.expectedSalaries[0].currency}{' '}
                                  {
                                    c.profile.expectedSalaries[0]
                                      .minimumSalaryValue
                                  }
                                  {c.profile.expectedSalaries[0]
                                    .maximumSalaryValue
                                    ? ` - ${c.profile.expectedSalaries[0].maximumSalaryValue}`
                                    : ''}
                                  {c.profile.expectedSalaries[0].frequency
                                    ? ` (${c.profile.expectedSalaries[0].frequency})`
                                    : ''}
                                </Column>
                              </Columns>
                            ) : null}
                          </Stack>
                        </Disclosure>
                      </Text>

                      <Columns space="gutter" collapseBelow="tablet">
                        <Column>
                          {c.source === 1 ? (
                            <Text
                              size="small"
                              tone="secondary"
                              icon={<IconPersonAdd />}
                            >
                              Sourced via Talent Search · {c.appliedDate} at{' '}
                              {c.appliedTime}
                            </Text>
                          ) : (
                            <Text
                              size="small"
                              tone="secondary"
                              icon={<IconResume />}
                            >
                              Applied {c.appliedDate} at {c.appliedTime}
                            </Text>
                          )}
                        </Column>
                        <Column width="content">
                          <Box
                            className="actionsContainer"
                            paddingBottom={{ mobile: 'xsmall', tablet: 'none' }}
                          >
                            <Bleed top={{ tablet: 'xxsmall' }}>
                              <Inline space="xsmall">
                                {/* Star rating button */}
                                <MenuRenderer
                                  offsetSpace="medium"
                                  align="left"
                                  trigger={(triggerProps) => (
                                    <Button
                                      variant="soft"
                                      size="small"
                                      {...triggerProps}
                                    >
                                      {c.rating ? (
                                        <Inline space="xxsmall" alignY="center">
                                          <IconStar active />
                                          {Math.floor(c.rating).toString()}
                                        </Inline>
                                      ) : (
                                        <IconStar />
                                      )}
                                    </Button>
                                  )}
                                >
                                  {[1, 2, 3, 4, 5].map((score) => (
                                    <MenuItem
                                      key={score}
                                      onClick={() => {
                                        const updatedCandidates = [
                                          ...candidates,
                                        ];
                                        updatedCandidates[index].rating = score;
                                        setCandidates(updatedCandidates);
                                      }}
                                    >
                                      {new Array(score).fill('').map((_, i) => (
                                        <IconStar key={i} active />
                                      ))}
                                    </MenuItem>
                                  ))}
                                </MenuRenderer>

                                {/* Conditional buttons based on tab and candidate status */}
                                {selectedMainTab === 'potential' ||
                                selectedMainTab === 'recommended' ? (
                                  /* Potential / Recommended tabs: Invite to Apply or Invited badge */
                                  <>
                                    {c.bucket.toUpperCase() !== 'SHORTLIST' ? (
                                      <Button
                                        variant="solid"
                                        size="small"
                                        tone="brandAccent"
                                        icon={<IconPersonAdd />}
                                        onClick={() =>
                                          updateCandidateBucket(
                                            c.id,
                                            'SHORTLIST',
                                          )
                                        }
                                      >
                                        Invite to Apply
                                      </Button>
                                    ) : (
                                      <Button
                                        variant="soft"
                                        size="small"
                                        tone="formAccent"
                                        icon={<IconTick />}
                                        disabled
                                      >
                                        Invited
                                      </Button>
                                    )}
                                    {c.bucket.toUpperCase() !==
                                    'NOTSUITABLE' ? (
                                      <Button
                                        variant="soft"
                                        size="small"
                                        icon={<IconThumb direction="down" />}
                                        onClick={() =>
                                          updateCandidateBucket(
                                            c.id,
                                            'NOTSUITABLE',
                                          )
                                        }
                                      >
                                        Not a Fit
                                      </Button>
                                    ) : null}
                                  </>
                                ) : c.bucket.toUpperCase() === 'INBOX' ? (
                                  <>
                                    {/* Not Suitable button - only for INBOX */}
                                    <Button
                                      variant="solid"
                                      size="small"
                                      icon={<IconThumb direction="down" />}
                                      onClick={() =>
                                        updateCandidateBucket(
                                          c.id,
                                          'NOTSUITABLE',
                                        )
                                      }
                                    >
                                      Not Suitable
                                    </Button>

                                    {/* Shortlist button - only for INBOX */}
                                    <Button
                                      variant="solid"
                                      size="small"
                                      icon={<IconStar />}
                                      onClick={() =>
                                        updateCandidateBucket(c.id, 'SHORTLIST')
                                      }
                                    >
                                      Shortlist
                                    </Button>

                                    {/* Progress button - icon only for INBOX */}
                                    <MenuRenderer
                                      offsetSpace="medium"
                                      align="right"
                                      trigger={(triggerProps) => (
                                        <Button
                                          variant="solid"
                                          size="small"
                                          {...triggerProps}
                                        >
                                          <IconArrow direction="right" />
                                        </Button>
                                      )}
                                    >
                                      {Object.entries(bucketCounts)
                                        .filter(
                                          ([name]) =>
                                            name.toLowerCase() !== 'new' &&
                                            name.toLowerCase() !== 'total',
                                        )
                                        .map(([status]) => (
                                          <MenuItem
                                            key={status}
                                            onClick={() =>
                                              updateCandidateBucket(
                                                c.id,
                                                status.toUpperCase(),
                                              )
                                            }
                                          >
                                            {status === 'NotSuitable'
                                              ? 'Not Suitable'
                                              : status}{' '}
                                            {status.toUpperCase() ===
                                            c.bucket.toUpperCase() ? (
                                              <IconTick />
                                            ) : null}
                                          </MenuItem>
                                        ))}
                                    </MenuRenderer>
                                  </>
                                ) : (
                                  <>
                                    {/* Move to button - for assigned statuses (not INBOX) */}
                                    <MenuRenderer
                                      offsetSpace="medium"
                                      align="right"
                                      trigger={(triggerProps) => (
                                        <Button
                                          variant="solid"
                                          size="small"
                                          icon={<IconArrow direction="right" />}
                                          iconPosition="trailing"
                                          {...triggerProps}
                                        >
                                          Move to
                                        </Button>
                                      )}
                                    >
                                      {Object.entries(bucketCounts)
                                        .filter(
                                          ([name]) =>
                                            name.toLowerCase() !== 'new' &&
                                            name.toLowerCase() !== 'total',
                                        )
                                        .map(([status]) => (
                                          <MenuItem
                                            key={status}
                                            onClick={() =>
                                              updateCandidateBucket(
                                                c.id,
                                                status.toUpperCase(),
                                              )
                                            }
                                          >
                                            {status === 'NotSuitable'
                                              ? 'Not Suitable'
                                              : status}{' '}
                                            {status.toUpperCase() ===
                                            c.bucket.toUpperCase() ? (
                                              <IconTick />
                                            ) : null}
                                          </MenuItem>
                                        ))}
                                    </MenuRenderer>
                                  </>
                                )}
                              </Inline>
                            </Bleed>
                          </Box>
                        </Column>
                      </Columns>
                    </Stack>
                  </Column>
                </Columns>
              </PageBlock>
            </Box>
            <Divider />
          </Box>
        );
      })}
    </>
  );

  return (
    <>
      <Drawer
        title="Filters"
        width="small"
        position="right"
        open={responsiveValue({ mobile: filtersOpen, desktop: false }) ?? false}
        onClose={() => setFiltersOpen(false)}
      >
        <Filters />
      </Drawer>

      <Drawer
        title="Switch Dataset"
        width="small"
        position="right"
        open={datasetPickerOpen}
        onClose={() => setDatasetPickerOpen(false)}
      >
        <Stack space="medium">
          <Text tone="secondary">
            Select a candidate dataset to load into the application.
          </Text>
          <Stack space="small">
            {getDatasetKeys().map((key) => (
              <Box
                key={key}
                background={
                  selectedDataset === key ? 'formAccentSoft' : 'surface'
                }
                borderRadius="standard"
                padding="medium"
                cursor="pointer"
                onClick={() => handleDatasetChange(key)}
                style={{
                  border:
                    selectedDataset === key
                      ? '2px solid var(--braid-formAccent)'
                      : '1px solid var(--braid-border)',
                }}
              >
                <Columns space="small" alignY="center">
                  <Column width="content">
                    {selectedDataset === key ? (
                      <IconTick tone="formAccent" />
                    ) : (
                      <IconDocument tone="secondary" />
                    )}
                  </Column>
                  <Column>
                    <Stack space="xsmall">
                      <Text
                        weight={selectedDataset === key ? 'strong' : 'regular'}
                      >
                        {datasetLabels[key]}
                      </Text>
                      <Text size="small" tone="secondary">
                        {datasets[key].length} candidates
                      </Text>
                    </Stack>
                  </Column>
                </Columns>
              </Box>
            ))}
          </Stack>
        </Stack>
      </Drawer>

      <Page
        footer={
          <EmployerFooter
            dropdown1={dropdown1}
            dropdown2={dropdown2}
            onDropdown1Change={setDropdown1}
            onDropdown2Change={setDropdown2}
          />
        }
        footerPosition="belowFold"
      >
        <Stack space="none">
          <EmployerHeader selectedNavItem="jobs" />

          <Box
            paddingX={{ mobile: 'xsmall', tablet: 'gutter', desktop: 'none' }}
            paddingY="xlarge"
          >
            <PageBlock width="full">
              <Columns space="medium" collapseBelow="tablet">
                <Column>
                  <Stack space="medium">
                    <Heading level="3">
                      {datasetJobTitles[selectedDataset]}
                    </Heading>
                    <Inline space="large" collapseBelow="tablet">
                      <Inline space="xsmall" alignY="center">
                        <Box
                          component="span"
                          display="inline"
                          position="relative"
                          style={{
                            width: '12px',
                            height: '12px',
                            display: 'inline-block',
                          }}
                        >
                          {/* Static inner circle */}
                          <Box
                            component="span"
                            display="inline"
                            style={{
                              position: 'absolute',
                              top: '50%',
                              left: '50%',
                              transform: 'translate(-50%, -50%)',
                              width: '6px',
                              height: '6px',
                              borderRadius: '50%',
                              backgroundColor: '#F7C124',
                              zIndex: 2,
                            }}
                          />
                          {/* Blinking outer filled circle */}
                          <Box
                            component="span"
                            display="inline"
                            style={{
                              position: 'absolute',
                              top: '50%',
                              left: '50%',
                              transform: 'translate(-50%, -50%)',
                              width: '12px',
                              height: '12px',
                              borderRadius: '50%',
                              backgroundColor: '#F7C124',
                              animation: 'pulse-fade 2s ease-in-out infinite',
                              zIndex: 1,
                            }}
                          />
                        </Box>
                        <style>{`
@keyframes pulse-fade {
  0%, 100% { opacity: 0.3; }
  50% { opacity: 0; }
}
                        `}</style>
                        <Text
                          size="small"
                          tone="secondary"
                          style={{ textDecoration: 'underline' }}
                        >
                          Hiring in progress
                        </Text>
                      </Inline>
                      <Text size="small" tone="secondary">
                        <Strong>9</Strong> days left
                      </Text>
                      <Text size="small" tone="secondary">
                        <Strong>{activeCandidates.length}</Strong> total
                        applications
                      </Text>
                    </Inline>
                  </Stack>
                </Column>
                <Column width="content">
                  <Inline space="xxsmall">
                    <TooltipRenderer tooltip={<Text>Add a Candidate</Text>}>
                      {({ triggerProps }) => (
                        <Button size="small" variant="soft" {...triggerProps}>
                          <IconPersonAdd />
                        </Button>
                      )}
                    </TooltipRenderer>
                    <TooltipRenderer tooltip={<Text>Manage Job</Text>}>
                      {({ triggerProps }) => (
                        <Button size="small" variant="soft" {...triggerProps}>
                          <IconSettings />
                        </Button>
                      )}
                    </TooltipRenderer>
                    <TooltipRenderer tooltip={<Text>Switch Dataset</Text>}>
                      {({ triggerProps }) => (
                        <Button
                          size="small"
                          variant="soft"
                          tone={datasetPickerOpen ? 'brandAccent' : undefined}
                          onClick={() => setDatasetPickerOpen(true)}
                          {...triggerProps}
                        >
                          <IconDocument />
                        </Button>
                      )}
                    </TooltipRenderer>
                    <Box position="relative">
                      <style>
                        {`
@keyframes pulse {
0% { transform: scale(1); opacity: 0.5; }
100% { transform: scale(1.15, 1.5); opacity: 0; }
}
.pulse {
animation: pulse 1.4s infinite;
}`}
                      </style>
                      <Box
                        className="pulse"
                        position="absolute"
                        inset={0}
                        borderRadius="standard"
                        background="brandAccent"
                      />
                      <Button
                        size="small"
                        tone="brandAccent"
                        icon={<IconRocket />}
                        iconPosition="trailing"
                      >
                        Upgrade
                      </Button>
                    </Box>
                  </Inline>
                </Column>
              </Columns>
            </PageBlock>
          </Box>

          <Box
            paddingX={{ mobile: 'xsmall', tablet: 'gutter', desktop: 'none' }}
          >
            <TabsProvider
              id="job-tabs"
              selectedItem={selectedMainTab}
              onChange={(_, selectedItem) => {
                if (selectedItem) {
                  setSelectedMainTab(
                    selectedItem as
                      | 'applications'
                      | 'recommended'
                      | 'potential'
                      | 'notes',
                  );
                }
              }}
            >
              <Tabs
                size="small"
                divider="none"
                gutter="gutter"
                label="Job view tabs"
              >
                <Tab item="applications">Applications</Tab>
                <Tab item="recommended">
                  Recommended{' '}
                  {recommendedCount > 0 && (
                    <Badge
                      tone={
                        selectedMainTab === 'recommended' ? 'info' : 'neutral'
                      }
                    >
                      {`${recommendedCount}`}
                    </Badge>
                  )}
                </Tab>
                <Tab item="potential">
                  Potential Candidates{' '}
                  <Badge
                    tone={selectedMainTab === 'potential' ? 'info' : 'neutral'}
                  >
                    {`${potentialBucketCounts.all}`}
                  </Badge>
                </Tab>
                <Tab item="notes">Notes</Tab>
              </Tabs>
            </TabsProvider>
          </Box>

          <Box
            background="neutralLight"
            paddingTop="medium"
            paddingBottom={filterColumnGutter}
          >
            <PageBlock width="full">
              <Box
                display={{ mobile: 'block', desktop: 'flex' }}
                style={{ gap: '20px' }}
              >
                <Hidden below="desktop">
                  <Box
                    position="sticky"
                    style={{
                      top: '24px',
                      alignSelf: 'flex-start',
                      width: filtersOpen ? filterColumnWidth : '88px',
                      // When expanding: wait 200ms for icon fade-out. When collapsing: wait 200ms for content fade-out
                      transition: filtersOpen
                        ? 'width 250ms cubic-bezier(0.4, 0, 0.2, 1) 200ms'
                        : 'width 250ms cubic-bezier(0.4, 0, 0.2, 1) 200ms',
                    }}
                  >
                    <Box
                      background="surface"
                      borderRadius="large"
                      style={{
                        height: filtersOpen ? 'auto' : '88px',
                        // maxHeight: viewport - header(60px) - projectManagerSection(~114px) - tabs(~44px) - paddingTop(~20px) - paddingBottom(~20px) - bottomMargin(~24px)
                        // Total offset ≈ 280px
                        maxHeight: filtersOpen ? 'calc(100vh - 280px)' : '88px',
                        overflowX: 'hidden' as const,
                        overflowY: filtersOpen
                          ? ('auto' as const)
                          : ('hidden' as const),
                        // When expanding: wait 150ms for icon fade-out. When collapsing: wait 200ms for content fade-out
                        transition: filtersOpen
                          ? 'max-height 250ms cubic-bezier(0.4, 0, 0.2, 1) 150ms'
                          : 'max-height 250ms cubic-bezier(0.4, 0, 0.2, 1) 200ms',
                        padding: '24px',
                      }}
                      position="relative"
                    >
                      <Box
                        style={{
                          opacity: filtersOpen ? 1 : 0,
                          visibility: filtersOpen
                            ? ('visible' as const)
                            : ('hidden' as const),
                          // When expanding: wait 450ms (200ms icon fade + 250ms expand). When collapsing: immediate
                          transition: filtersOpen
                            ? 'opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 450ms, visibility 0ms linear 450ms'
                            : 'opacity 200ms cubic-bezier(0.4, 0, 0.2, 1), visibility 0ms linear 200ms',
                          pointerEvents: filtersOpen
                            ? ('auto' as const)
                            : ('none' as const),
                          position: filtersOpen
                            ? ('relative' as const)
                            : ('absolute' as const),
                          // Fixed width to prevent Spread from following shrinking container
                          width: `calc(${filterColumnWidth} - 48px)`, // Account for padding (24px * 2)
                        }}
                      >
                        <Stack space="medium">
                          <Spread space="small">
                            <Text weight="strong">Filters</Text>
                            <ButtonIcon
                              variant="soft"
                              tone="neutral"
                              icon={<IconChevron direction="left" />}
                              label="Hide filters"
                              onClick={() => setFiltersOpen(false)}
                            />
                          </Spread>
                          <Filters />
                        </Stack>
                      </Box>
                      {/* Collapsed state icon overlay */}
                      <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        style={{
                          position: 'absolute' as const,
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          opacity: filtersOpen ? 0 : 1,
                          visibility: filtersOpen
                            ? ('hidden' as const)
                            : ('visible' as const),
                          // When expanding: immediate visibility hidden, fade-out. When collapsing: wait 450ms
                          transition: filtersOpen
                            ? 'opacity 150ms cubic-bezier(0.4, 0, 0.2, 1), visibility 0ms linear 0ms'
                            : 'opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 450ms, visibility 0ms linear 450ms',
                          pointerEvents: filtersOpen
                            ? ('none' as const)
                            : ('auto' as const),
                        }}
                      >
                        <ButtonIcon
                          variant="soft"
                          tone="neutral"
                          icon={<IconFilter />}
                          onClick={() => setFiltersOpen(true)}
                          label="Show Filters"
                        />
                      </Box>
                    </Box>
                  </Box>
                </Hidden>
                <Box flexGrow={1}>
                  <Box
                    background="surface"
                    borderRadius="large"
                    overflow="hidden"
                  >
                    <Box background="surface" paddingY="medium">
                      <PageBlock width="full">
                        <Columns space="large" alignY="center">
                          <Column>
                            <Inline
                              space={{ mobile: 'small', tablet: 'small' }}
                              alignY="center"
                            >
                              <Bleed left={{ tablet: 'xxsmall' }}>
                                <Box
                                  style={{ width: avatarSize }}
                                  position="relative"
                                  display="flex"
                                  alignItems="center"
                                  justifyContent="center"
                                >
                                  <CheckboxStandalone
                                    aria-label="Select all candidates"
                                    checked={activeCandidates.every(({ id }) =>
                                      selectedCandidates.includes(id),
                                    )}
                                    onChange={({
                                      currentTarget: { checked },
                                    }) => {
                                      setSelectedCandidates(
                                        checked
                                          ? activeCandidates.map((c) => c.id)
                                          : [],
                                      );
                                    }}
                                  />
                                </Box>
                              </Bleed>
                              <Box
                                pointerEvents={
                                  selectedCandidates.length > 0
                                    ? undefined
                                    : 'none'
                                }
                                opacity={
                                  selectedCandidates.length > 0 ? undefined : 0
                                }
                                transition="fast"
                              >
                                <Inline space="medium" alignY="center">
                                  <ButtonIcon
                                    variant="transparent"
                                    icon={<IconMail />}
                                    label={
                                      selectedCandidates.length > 0
                                        ? 'Email'
                                        : 'Please select candidates to email'
                                    }
                                    id="email"
                                  />
                                  <MenuRenderer
                                    offsetSpace="xsmall"
                                    align="left"
                                    trigger={(triggerProps) => (
                                      <ButtonIcon
                                        variant="transparent"
                                        icon={<IconArrow direction="right" />}
                                        label={
                                          selectedCandidates.length > 0
                                            ? 'Progress'
                                            : 'Please select candidates to progress'
                                        }
                                        id="bulk-progress"
                                        {...triggerProps}
                                      />
                                    )}
                                  >
                                    {Object.entries(bucketCounts)
                                      .filter(
                                        ([name]) =>
                                          name.toLowerCase() !== 'new' &&
                                          name.toLowerCase() !== 'total',
                                      )
                                      .map(([status]) => (
                                        <MenuItem
                                          key={status}
                                          onClick={() => {
                                            // Bulk update all selected candidates
                                            selectedCandidates.forEach((id) => {
                                              updateCandidateBucket(
                                                id,
                                                status.toUpperCase(),
                                              );
                                            });
                                          }}
                                        >
                                          {status === 'NotSuitable'
                                            ? 'Not Suitable'
                                            : status}
                                        </MenuItem>
                                      ))}
                                  </MenuRenderer>
                                </Inline>
                              </Box>
                            </Inline>
                          </Column>
                          <Column width="content">
                            <Inline space="medium" alignY="center">
                              <Hidden above="tablet">
                                <ButtonIcon
                                  variant="transparent"
                                  icon={<IconFilter />}
                                  onClick={() =>
                                    setFiltersOpen((prev) => !prev)
                                  }
                                  label="Show Filters"
                                  id="filters"
                                />
                              </Hidden>
                              <Button
                                variant="transparent"
                                size="small"
                                id="expandcollapse"
                                onClick={() => {
                                  const newExpanded = !expandedCards;
                                  const newExpansion: Record<string, boolean> =
                                    {};
                                  candidates.forEach((c, index) => {
                                    newExpansion[
                                      `candidate_${c.lastName}${index}`
                                    ] = newExpanded;
                                  });
                                  setCandidateExpansion(newExpansion);
                                  setExpandedCards(newExpanded);
                                }}
                              >
                                <Inline space="xxsmall" alignY="center">
                                  {expandedCards ? 'Collapse' : 'Expand'}
                                  <IconEnlarge />
                                </Inline>
                              </Button>
                              <MenuRenderer
                                offsetSpace="small"
                                align="right"
                                trigger={(triggerProps) => (
                                  <Button
                                    variant="transparent"
                                    size="small"
                                    id="sortby"
                                    {...triggerProps}
                                  >
                                    <Inline space="xxsmall" alignY="center">
                                      Relevance
                                      <IconSort />
                                    </Inline>
                                  </Button>
                                )}
                              >
                                <MenuItem onClick={() => {}}>
                                  Relevance
                                </MenuItem>
                                <MenuItem onClick={() => {}}>
                                  Matching answers
                                </MenuItem>
                                <MenuItem onClick={() => {}}>
                                  Non-matching answers
                                </MenuItem>
                                <MenuItem onClick={() => {}}>
                                  Highest rating
                                </MenuItem>
                                <MenuItem onClick={() => {}}>
                                  Lowest rating
                                </MenuItem>
                                <MenuItem onClick={() => {}}>
                                  A-Z names
                                </MenuItem>
                                <MenuItem onClick={() => {}}>
                                  Z-A names
                                </MenuItem>
                                <MenuItem onClick={() => {}}>
                                  Newest application
                                </MenuItem>
                                <MenuItem onClick={() => {}}>
                                  Oldest application
                                </MenuItem>
                              </MenuRenderer>
                            </Inline>
                          </Column>
                        </Columns>
                      </PageBlock>
                    </Box>
                    {selectedMainTab === 'notes' ? (
                      <Box paddingY="xlarge" paddingX="gutter">
                        <Stack space="large" align="center">
                          <IconDocument size="fill" tone="secondary" />
                          <Stack space="small" align="center">
                            <Text size="large" weight="strong">
                              Notes
                            </Text>
                            <Text tone="secondary" align="center">
                              Notes and activity for this job will appear here.
                            </Text>
                          </Stack>
                        </Stack>
                      </Box>
                    ) : (
                      <CandidateList />
                    )}
                  </Box>
                </Box>
              </Box>
            </PageBlock>
          </Box>
        </Stack>
      </Page>
    </>
  );
}
