import {
  Badge,
  Box,
  Button,
  ButtonIcon,
  Column,
  Columns,
  Heading,
  IconAI,
  IconArrow,
  IconBookmark,
  IconClear,
  IconInfo,
  IconLocation,
  IconSearch,
  Inline,
  List,
  Page,
  PageBlock,
  Spread,
  Stack,
  Text,
  TextField,
  TextLink,
  TooltipRenderer,
} from 'braid-design-system';
import { useState } from 'react';

import { CandidateSiteChrome } from './ConversationalOnboarding/CandidateSiteChrome.js';
import * as styles from './ConversationalOnboarding/ConversationalOnboarding.css.js';

interface PostOnboardingHomeProps {
  environment?: 'development' | 'production';
}

interface Job {
  id: number;
  title: string;
  companyName: string;
  location: string;
  salary: string;
  listingDateDisplay: string;
  bulletPoints: string[];
  signals: string[];
}

const recommendedJobs: Job[] = [
  {
    id: 1,
    title: 'Client Advisor | Full-time | Sydney',
    companyName: 'Tiffany & Co.',
    location: 'Melbourne VIC',
    salary: '$82,099 - $92,404 plus 11% Superannuation',
    listingDateDisplay: '22m ago',
    bulletPoints: [
      'Build lasting client relationships in a luxury retail environment',
      'Deliver exceptional service aligned with brand standards',
      'Opportunity to grow within a global organisation',
    ],
    signals: ['new', 'strong', 'earlyApplicant', 'expiringSoon'],
  },
  {
    id: 2,
    title: 'Client Advisor | Full-time | Sydney',
    companyName: 'Tiffany & Co.',
    location: 'Melbourne VIC',
    salary: '$82,099 - $92,404 plus 11% Superannuation',
    listingDateDisplay: '22m ago',
    bulletPoints: [
      'Build lasting client relationships in a luxury retail environment',
      'Deliver exceptional service aligned with brand standards',
      'Opportunity to grow within a global organisation',
    ],
    signals: ['new', 'strong', 'earlyApplicant', 'expiringSoon'],
  },
];

function JobCard({ job }: { job: Job }) {
  return (
    <Box
      component="article"
      padding="gutter"
      boxShadow="borderNeutralLight"
      borderRadius="large"
    >
      <Stack space="small">
        <Stack space="xsmall">
          <Text weight="strong" size="large" component="h3">
            {job.title}
          </Text>
          <Text tone="secondary">{job.companyName}</Text>
          <Inline space="xxsmall" alignY="center">
            {job.signals.includes('new') ? (
              <Badge tone="positive">New to you</Badge>
            ) : null}
            {job.signals.includes('strong') ? (
              <Badge tone="info">Strong applicant</Badge>
            ) : null}
            {job.signals.includes('earlyApplicant') ? (
              <Badge tone="info">Be an early applicant</Badge>
            ) : null}
            {job.signals.includes('expiringSoon') ? (
              <Badge tone="critical">Expiring soon</Badge>
            ) : null}
          </Inline>
        </Stack>

        <Stack space="xsmall">
          <Text size="small" tone="secondary">
            {job.location}
          </Text>
          <Text size="small" tone="secondary">
            {job.salary}
          </Text>
        </Stack>

        <List size="small" tone="secondary" space="xxsmall">
          {job.bulletPoints.map((bullet) => (
            <Text key={bullet}>{bullet}</Text>
          ))}
        </List>

        <Spread space="small" alignY="center">
          <Text size="xsmall" tone="secondary">
            {job.listingDateDisplay}
          </Text>
          <Inline space="small" alignY="center">
            <Button
              size="small"
              variant="transparent"
              tone="neutral"
              icon={<IconBookmark />}
            >
              Save
            </Button>
            <Button
              size="small"
              variant="transparent"
              tone="neutral"
              icon={<IconClear />}
            >
              Hide
            </Button>
          </Inline>
        </Spread>
      </Stack>
    </Box>
  );
}

export function PostOnboardingHome(_props: PostOnboardingHomeProps) {
  const [what, setWhat] = useState('');
  const [where, setWhere] = useState('');
  const [askValue, setAskValue] = useState('');

  return (
    <Page footer={<></>}>
      <CandidateSiteChrome activeNav="job-search" footerVariant="full">
        <Box className={styles.heroBackground} paddingY="large">
          <PageBlock width="large">
            <Stack space="small">
              <Columns space="small" collapseBelow="tablet" alignY="bottom">
                <Column>
                  <TextField
                    id="home-what"
                    label="What"
                    placeholder="Describe what you're looking for..."
                    value={what}
                    onChange={(e) => setWhat(e.currentTarget.value)}
                  />
                </Column>
                <Column>
                  <TextField
                    id="home-where"
                    label="Where"
                    placeholder="Enter suburb, city, or region"
                    icon={<IconLocation />}
                    value={where}
                    onChange={(e) => setWhere(e.currentTarget.value)}
                  />
                </Column>
                <Column width="content">
                  <Button tone="brandAccent">SEEK</Button>
                </Column>
              </Columns>
              <Inline space="xsmall" collapseBelow="tablet">
                {[
                  'Classification',
                  'Work type',
                  'Remote',
                  'Pay',
                  'Listing time',
                ].map((filter) => (
                  <Button
                    key={filter}
                    tone="neutral"
                    variant="soft"
                    size="small"
                  >
                    {filter}
                  </Button>
                ))}
              </Inline>
            </Stack>
          </PageBlock>
        </Box>

        <Box paddingY="large">
          <PageBlock width="large">
            <Columns space="xlarge" collapseBelow="desktop">
              <Column>
                <Stack space="small">
                  <Inline space="xxsmall" alignY="center">
                    <Heading level="3">Recommended</Heading>
                    <TooltipRenderer
                      tooltip={
                        <Text>
                          Based on your profile, job views and applications.
                        </Text>
                      }
                    >
                      {({ triggerProps }) => (
                        <Box
                          component="span"
                          display="inline"
                          {...triggerProps}
                        >
                          <IconInfo size="xsmall" tone="secondary" />
                        </Box>
                      )}
                    </TooltipRenderer>
                  </Inline>

                  <Stack space="xsmall">
                    {recommendedJobs.map((job) => (
                      <JobCard key={job.id} job={job} />
                    ))}
                  </Stack>

                  <Box
                    boxShadow="borderNeutralLight"
                    borderRadius="large"
                    padding="medium"
                  >
                    <Columns space="medium" alignY="center">
                      <Column>
                        <Stack space="xxsmall">
                          <Text weight="strong">
                            Bendigo &amp; Adelaide Bank
                          </Text>
                          <Text size="small" tone="secondary">
                            Explore careers and company insights.
                          </Text>
                        </Stack>
                      </Column>
                      <Column width="content">
                        <Button
                          tone="formAccent"
                          variant="ghost"
                          icon={<IconArrow direction="right" />}
                          iconPosition="trailing"
                        >
                          View company
                        </Button>
                      </Column>
                    </Columns>
                  </Box>
                </Stack>
              </Column>

              <Column width="2/5">
                <Stack space="small">
                  <Inline space="xsmall" alignY="center">
                    <Text
                      icon={<IconAI tone="brandAccent" />}
                      weight="strong"
                      size="large"
                    >
                      AI Career Agent
                    </Text>
                    <Badge tone="promote">Beta</Badge>
                  </Inline>

                  <Box className={styles.agentSidebar} padding="medium">
                    <Stack space="medium">
                      <Box className={styles.agentBubble}>
                        <Text>
                          Welcome, ask about jobs, pay, hiring trends, and
                          career paths. What would you like to know?
                        </Text>
                      </Box>

                      <Inline
                        space="xxsmall"
                        align="right"
                        collapseBelow="tablet"
                      >
                        {[
                          'Market insights',
                          'Improve recommendations',
                          'Salary guide',
                        ].map((chip) => (
                          <Button
                            key={chip}
                            tone="neutral"
                            variant="ghost"
                            size="small"
                          >
                            {chip}
                          </Button>
                        ))}
                      </Inline>

                      <Box className={styles.askInput} padding="small">
                        <Columns space="small" alignY="center">
                          <Column>
                            <TextField
                              id="ask-seek"
                              label=" "
                              aria-label="Ask SEEK"
                              placeholder="Ask SEEK..."
                              value={askValue}
                              onChange={(e) =>
                                setAskValue(e.currentTarget.value)
                              }
                            />
                          </Column>
                          <Column width="content">
                            <ButtonIcon
                              id="send-ask"
                              label="Send"
                              icon={<IconSearch />}
                              variant="soft"
                              tone="formAccent"
                            />
                          </Column>
                        </Columns>
                      </Box>
                    </Stack>
                  </Box>

                  <Text size="small" tone="secondary">
                    <TextLink href="/templates/conversational-onboarding">
                      Restart onboarding
                    </TextLink>
                  </Text>
                </Stack>
              </Column>
            </Columns>
          </PageBlock>
        </Box>
      </CandidateSiteChrome>
    </Page>
  );
}
