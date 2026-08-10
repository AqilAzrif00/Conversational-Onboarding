import {
  Autosuggest,
  Badge,
  Box,
  Button,
  Card,
  Column,
  Columns,
  Heading,
  Hidden,
  IconAI,
  IconArrow,
  IconBookmark,
  IconChevron,
  IconClear,
  IconHistory,
  IconInfo,
  IconSearch,
  Inline,
  List,
  Link,
  PageBlock,
  Spread,
  Stack,
  Text,
  TextField,
  TextLink,
  Textarea,
  Tiles,
  TooltipRenderer,
  useResponsiveValue,
} from 'braid-design-system';
import { vars } from 'braid-design-system/css';
import { useState } from 'react';

import * as styles from './CareerFeedPage.css';

interface CareerFeedPageProps {
  environment?: 'development' | 'production';
}

interface JobBranding {
  jdpLogo?: string;
  serpLogo?: string;
  cover?: string;
}

interface Job {
  id: number;
  title: string;
  companyName: string;
  location: string;
  area?: string;
  workType?: string;
  salary?: string;
  listingDateDisplay?: string;
  teaser?: string;
  bulletPoints: string[];
  classification?: string;
  subClassification?: string;
  displayType?: string;
  signals?: string[];
  branding?: JobBranding;
}

type LogoPosition = 'top' | 'side';

const JobCard = ({
  job,
  saved,
  logoPosition = 'side',
}: {
  job: Job;
  saved?: boolean;
  logoPosition?: LogoPosition;
}) => {
  const strongMatch = false;
  const showBadges =
    job.signals?.includes('new') ||
    job.signals?.includes('earlyApplicant') ||
    job.signals?.includes('urgentHire') ||
    strongMatch;

  const showLogo =
    job.displayType !== 'classic' &&
    Boolean(job.branding?.serpLogo) &&
    logoPosition !== 'top';

  const TopLogo = () =>
    logoPosition === 'top' && job.branding?.serpLogo ? (
      <Box className={styles.jobLogoFrame} overflow="hidden">
        <Box className={styles.jobLogoWell}>
          <Box
            component="img"
            src={job.branding.serpLogo}
            alt=""
            className={styles.jobLogoImg}
          />
        </Box>
      </Box>
    ) : null;

  const SideLogo = () =>
    showLogo ? (
      <Column width="content">
        <Box className={styles.jobLogoFrame} overflow="hidden">
          <Box className={styles.jobLogoWell}>
            <Box
              component="img"
              src={job.branding!.serpLogo}
              alt=""
              className={styles.jobLogoImg}
            />
          </Box>
        </Box>
      </Column>
    ) : null;

  return (
    <Box
      component="article"
      padding="gutter"
      boxShadow="borderNeutralLight"
      borderRadius="large"
      position="relative"
      cursor="pointer"
    >
      <Stack space="small">
        <Stack space="small">
          <TopLogo />

          <Columns space="small" collapseBelow="tablet" reverse>
            <SideLogo />

            <Column>
              <Stack space="small">
                <Stack space="xsmall">
                  <Text weight="strong" size="large" component="h3">
                    {job.title}
                  </Text>
                  <Text tone="secondary">{job.companyName}</Text>

                  {showBadges ? (
                    <Inline
                      space="xxsmall"
                      reverse={false}
                      collapseBelow="tablet"
                      alignY="center"
                    >
                      {job.signals?.includes('new') ? (
                        <Badge tone="positive">New to you</Badge>
                      ) : null}
                      {strongMatch ? (
                        <Badge tone="info">Strong match</Badge>
                      ) : null}
                      {job.signals?.includes('urgentHire') ? (
                        <Badge tone="promote">Urgently hiring</Badge>
                      ) : null}
                      {job.signals?.includes('earlyApplicant') ? (
                        <Badge tone="info">Be an early applicant</Badge>
                      ) : null}
                      {saved ? <Badge tone="neutral">Saved</Badge> : null}
                    </Inline>
                  ) : null}
                </Stack>

                {job.area || job.location || job.salary ? (
                  <Stack space="xsmall">
                    {job.area || job.location ? (
                      <Text size="small" tone="secondary">
                        {job.area}
                        {job.area && job.location ? ', ' : ''}
                        {job.location}
                      </Text>
                    ) : null}
                    {job.salary ? (
                      <Text size="small" tone="secondary">
                        {job.salary}
                      </Text>
                    ) : null}
                  </Stack>
                ) : null}
              </Stack>
            </Column>
          </Columns>
        </Stack>

        {job.bulletPoints.length > 0 ? (
          <List size="small" tone="secondary" space="xxsmall">
            {job.bulletPoints.map((bullet) => (
              <Text key={bullet}>{bullet}</Text>
            ))}
          </List>
        ) : null}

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
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              Save
            </Button>
            <Button
              size="small"
              variant="transparent"
              tone="neutral"
              icon={<IconClear />}
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              Hide
            </Button>
          </Inline>
        </Spread>
      </Stack>
    </Box>
  );
};

const SavedJobCard = ({ job }: { job: Job }) => (
  <Box
    component="article"
    padding="gutter"
    boxShadow="borderNeutralLight"
    borderRadius="large"
    position="relative"
    cursor="pointer"
  >
    <Stack space="small">
      {job.branding?.serpLogo ? (
        <Box className={styles.jobLogoFrame} overflow="hidden">
          <Box className={styles.jobLogoWell}>
            <Box
              component="img"
              src={job.branding.serpLogo}
              alt=""
              className={styles.jobLogoImg}
            />
          </Box>
        </Box>
      ) : null}

      <Stack space="xsmall">
        <Text weight="strong" size="large" component="h3">
          {job.title}
        </Text>
        <Text tone="secondary">{job.companyName}</Text>

        {job.area || job.location || job.salary ? (
          <Stack space="xsmall">
            {job.area || job.location ? (
              <Text size="small" tone="secondary">
                {job.area}
                {job.area && job.location ? ', ' : ''}
                {job.location}
              </Text>
            ) : null}
            {job.salary ? (
              <Text size="small" tone="secondary">
                {job.salary}
              </Text>
            ) : null}
          </Stack>
        ) : null}

        {job.listingDateDisplay ? (
          <Text size="xsmall" tone="secondary">
            {job.listingDateDisplay}
          </Text>
        ) : null}
      </Stack>
    </Stack>
  </Box>
);

export function CareerFeedPage({
  environment: _environment,
}: CareerFeedPageProps) {
  const [what, setWhat] = useState('');
  const [location, setLocation] = useState<{ text: string }>({ text: '' });
  const [refinementPrompt, setRefinementPrompt] = useState('');
  const responsiveValue = useResponsiveValue();
  const overflowMode = responsiveValue({
    mobile: 'auto',
    tablet: 'visible',
  } as const);
  const recentSearchWhiteSpace = responsiveValue({
    mobile: 'nowrap',
    tablet: 'normal',
  });

  const SeekLogo = () => (
    <svg
      viewBox="1.51 1.51 166.09 65.01"
      className={styles.navLogo}
      role="img"
      aria-label="SEEK"
    >
      <circle
        r="30"
        cx="34"
        cy="34"
        fill={vars.foregroundColor.neutralInverted}
      />
      <path
        fill={vars.backgroundColor.brand}
        d="M34.015,1.51c-17.952,0-32.506,14.552-32.506,32.507c0,17.952,14.554,32.505,32.506,32.505
        c17.958,0,32.508-14.553,32.508-32.505C66.523,16.062,51.972,1.51,34.015,1.51z M8.262,41.733c-0.281,0-0.511-0.226-0.511-0.504
        c0-0.281,0.229-0.511,0.511-0.511c0.278,0,0.504,0.229,0.504,0.511C8.766,41.508,8.541,41.733,8.262,41.733z M8.262,34.907
        c-0.281,0-0.511-0.229-0.511-0.51s0.229-0.509,0.511-0.509c0.278,0,0.504,0.228,0.504,0.509S8.541,34.907,8.262,34.907z
        M8.262,28.077c-0.281,0-0.511-0.229-0.511-0.509c0-0.281,0.229-0.507,0.511-0.507c0.278,0,0.504,0.226,0.504,0.507
        C8.766,27.849,8.541,28.077,8.262,28.077z M11.764,41.991c-0.422,0-0.762-0.342-0.762-0.762c0-0.422,0.34-0.765,0.762-0.765
        c0.421,0,0.762,0.343,0.762,0.765C12.526,41.649,12.186,41.991,11.764,41.991z M11.764,35.158c-0.422,0-0.762-0.339-0.762-0.761
        c0-0.42,0.34-0.761,0.762-0.761c0.421,0,0.762,0.341,0.762,0.761C12.526,34.819,12.186,35.158,11.764,35.158z M11.764,28.33
        c-0.422,0-0.762-0.341-0.762-0.762c0-0.422,0.34-0.763,0.762-0.763c0.421,0,0.762,0.341,0.762,0.763
        C12.526,27.989,12.186,28.33,11.764,28.33z M15.867,42.246c-0.562,0-1.019-0.455-1.019-1.017c0-0.561,0.457-1.018,1.019-1.018
        c0.558,0,1.016,0.457,1.016,1.018C16.882,41.791,16.424,42.246,15.867,42.246z M15.867,35.412c-0.562,0-1.019-0.453-1.019-1.015
        c0-0.562,0.457-1.016,1.019-1.016c0.558,0,1.016,0.453,1.016,1.016C16.882,34.959,16.424,35.412,15.867,35.412z M15.867,28.583
        c-0.562,0-1.019-0.451-1.019-1.015c0-0.562,0.457-1.016,1.019-1.016c0.558,0,1.016,0.453,1.016,1.016
        C16.882,28.132,16.424,28.583,15.867,28.583z M20.18,42.497c-0.702,0-1.27-0.567-1.27-1.268c0-0.705,0.568-1.27,1.27-1.27
        c0.704,0,1.27,0.564,1.27,1.27C21.45,41.93,20.884,42.497,20.18,42.497z M20.18,35.669c-0.702,0-1.27-0.568-1.27-1.271
        s0.568-1.269,1.27-1.269c0.704,0,1.27,0.565,1.27,1.269S20.884,35.669,20.18,35.669z M20.18,28.84c-0.702,0-1.27-0.568-1.27-1.271
        s0.568-1.271,1.27-1.271c0.704,0,1.27,0.567,1.27,1.271S20.884,28.84,20.18,28.84z M25.234,42.752c-0.842,0-1.523-0.681-1.523-1.522
        c0-0.845,0.682-1.523,1.523-1.523c0.84,0,1.522,0.679,1.522,1.523C26.756,42.071,26.074,42.752,25.234,42.752z M25.234,35.922
        c-0.842,0-1.523-0.684-1.523-1.524c0-0.842,0.682-1.523,1.523-1.523c0.84,0,1.522,0.682,1.522,1.523
        C26.756,35.238,26.074,35.922,25.234,35.922z M25.234,29.093c-0.842,0-1.523-0.683-1.523-1.524s0.682-1.525,1.523-1.525
        c0.84,0,1.522,0.684,1.522,1.525S26.074,29.093,25.234,29.093z M30.523,43.005c-0.983,0-1.778-0.792-1.778-1.775
        c0-0.982,0.795-1.78,1.778-1.78c0.985,0,1.779,0.798,1.779,1.78C32.302,42.213,31.508,43.005,30.523,43.005z M30.523,36.176
        c-0.983,0-1.778-0.796-1.778-1.778s0.795-1.776,1.778-1.776c0.985,0,1.779,0.794,1.779,1.776S31.508,36.176,30.523,36.176z
        M30.523,29.346c-0.983,0-1.778-0.796-1.778-1.777s0.795-1.776,1.778-1.776c0.985,0,1.779,0.795,1.779,1.776
        S31.508,29.346,30.523,29.346z M36.812,56.922c-1.121,0-2.027-0.911-2.027-2.034c0-1.119,0.906-2.027,2.027-2.027
        c1.125,0,2.035,0.908,2.035,2.027C38.847,56.011,37.938,56.922,36.812,56.922z M36.812,50.091c-1.121,0-2.027-0.91-2.027-2.03
        c0-1.122,0.906-2.036,2.027-2.036c1.125,0,2.035,0.914,2.035,2.036C38.847,49.181,37.938,50.091,36.812,50.091z M36.812,43.26
        c-1.121,0-2.027-0.909-2.027-2.03c0-1.123,0.906-2.033,2.027-2.033c1.125,0,2.035,0.91,2.035,2.033
        C38.847,42.351,37.938,43.26,36.812,43.26z M36.812,36.43c-1.121,0-2.027-0.91-2.027-2.032c0-1.124,0.906-2.03,2.027-2.03
        c1.125,0,2.035,0.906,2.035,2.03C38.847,35.52,37.938,36.43,36.812,36.43z M36.812,29.6c-1.121,0-2.027-0.908-2.027-2.031
        c0-1.122,0.906-2.031,2.027-2.031c1.125,0,2.035,0.909,2.035,2.031C38.847,28.691,37.938,29.6,36.812,29.6z M36.812,22.77
        c-1.121,0-2.027-0.912-2.027-2.032c0-1.123,0.906-2.03,2.027-2.03c1.125,0,2.035,0.907,2.035,2.03
        C38.847,21.857,37.938,22.77,36.812,22.77z M36.812,15.938c-1.121,0-2.027-0.91-2.027-2.029c0-1.123,0.906-2.033,2.027-2.033
        c1.125,0,2.035,0.91,2.035,2.033C38.847,15.027,37.938,15.938,36.812,15.938z M43.342,50.3c-1.233,0-2.238-1.002-2.238-2.239
        c0-1.239,1.004-2.242,2.238-2.242c1.24,0,2.243,1.003,2.243,2.242C45.585,49.298,44.582,50.3,43.342,50.3z M43.342,43.469
        c-1.233,0-2.238-1.003-2.238-2.239c0-1.239,1.004-2.242,2.238-2.242c1.24,0,2.243,1.003,2.243,2.242
        C45.585,42.466,44.582,43.469,43.342,43.469z M43.342,36.64c-1.233,0-2.238-1.004-2.238-2.242c0-1.237,1.004-2.238,2.238-2.238
        c1.24,0,2.243,1.001,2.243,2.238C45.585,35.636,44.582,36.64,43.342,36.64z M43.342,29.807c-1.233,0-2.238-1.002-2.238-2.238
        c0-1.238,1.004-2.24,2.238-2.24c1.24,0,2.243,1.002,2.243,2.24C45.585,28.805,44.582,29.807,43.342,29.807z M43.342,22.977
        c-1.233,0-2.238-1.003-2.238-2.239c0-1.239,1.004-2.242,2.238-2.242c1.24,0,2.243,1.003,2.243,2.242
        C45.585,21.974,44.582,22.977,43.342,22.977z M50.351,43.765c-1.393,0-2.517-1.126-2.517-2.517c0-1.389,1.124-2.516,2.517-2.516
        c1.391,0,2.513,1.127,2.513,2.516C52.863,42.639,51.742,43.765,50.351,43.765z M50.351,36.933c-1.393,0-2.517-1.123-2.517-2.515
        c0-1.386,1.124-2.517,2.517-2.517c1.391,0,2.513,1.131,2.513,2.517C52.863,35.81,51.742,36.933,50.351,36.933z M50.351,30.104
        c-1.393,0-2.517-1.125-2.517-2.515c0-1.393,1.124-2.517,2.517-2.517c1.391,0,2.513,1.124,2.513,2.517
        C52.863,28.979,51.742,30.104,50.351,30.104z M57.49,37.219c-1.519,0-2.756-1.234-2.756-2.754c0-1.523,1.238-2.757,2.756-2.757
        c1.521,0,2.754,1.233,2.754,2.757C60.244,35.984,59.012,37.219,57.49,37.219z"
      />
      <g fill={vars.foregroundColor.neutral}>
        <path
          d="M86.641,45.601c-3.697,0-7.037-0.408-10.012-3.385l3.834-3.833c1.942,1.938,4.467,2.208,6.269,2.208
          c2.031,0,4.148-0.675,4.148-2.434c0-1.174-0.629-1.985-2.479-2.167l-3.699-0.36c-4.24-0.404-6.854-2.253-6.854-6.586
          c0-4.869,4.282-7.485,9.064-7.485c3.653,0,6.72,0.632,8.976,2.75l-3.607,3.653c-1.354-1.217-3.43-1.576-5.459-1.576
          c-2.344,0-3.336,1.082-3.336,2.254c0,0.857,0.361,1.85,2.436,2.03l3.7,0.361c4.643,0.45,6.992,2.932,6.992,6.9
          C96.612,43.118,92.19,45.601,86.641,45.601z"
        />
        <path
          d="M104.548,35.405c0,3.022,1.85,5.232,5.143,5.232c2.568,0,3.832-0.722,5.32-2.21l3.564,3.472
          c-2.391,2.392-4.691,3.701-8.932,3.701c-5.547,0-10.867-2.526-10.867-12.045c0-7.668,4.148-11.997,10.236-11.997
          c6.539,0,10.238,4.783,10.238,11.232v2.614H104.548z M112.938,28.863c-0.635-1.396-1.943-2.434-3.926-2.434
          c-1.986,0-3.293,1.038-3.924,2.434c-0.361,0.859-0.494,1.491-0.541,2.529h8.932C113.433,30.354,113.298,29.723,112.938,28.863z"
        />
        <path
          d="M127.685,35.405c0,3.022,1.852,5.232,5.141,5.232c2.572,0,3.836-0.722,5.324-2.21l3.562,3.472
          c-2.391,2.392-4.691,3.701-8.93,3.701c-5.549,0-10.871-2.526-10.871-12.045c0-7.668,4.15-11.997,10.24-11.997
          c6.539,0,10.238,4.783,10.238,11.232v2.614H127.685z M136.075,28.863c-0.633-1.396-1.941-2.434-3.924-2.434
          c-1.986,0-3.295,1.038-3.926,2.434c-0.361,0.859-0.496,1.491-0.541,2.529h8.932C136.571,30.354,136.435,29.723,136.075,28.863z"
        />
        <path
          d="M160.339,45.331l-5.77-9.792l-2.486,2.802v6.99h-5.861V13.214h5.861v18.224l7.805-9.608h7.084l-8.391,9.473l9.02,14.029
          H160.339z"
        />
      </g>
    </svg>
  );

  const recommendedJobs: Job[] = [
    {
      area: 'CBD & Inner Suburbs',
      branding: {
        jdpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/a7638e86-60c9-c945-babb-db0b49feb9c5.1/jdpLogo',
        serpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/a7638e86-60c9-c945-babb-db0b49feb9c5.1/serpLogo',
        cover:
          'https://image-service-cdn.seek.com.au/aecdadd985be06be01212429a7ba335b88ce7a31/d2747771d5f4a0be5e1aca7ec708cb6c7640ac3e',
      },
      bulletPoints: [
        'Competitive remuneration, 17% super, salary packaging and leave loading',
        'Free and subsidised health and wellbeing services',
        'Flexible working arrangements, generous personal, parental and cultural leave',
      ],
      classification: 'Information & Communication Technology',
      companyName: 'University of Melbourne',
      displayType: 'promoted',
      listingDateDisplay: '5d ago',
      location: 'Melbourne',
      id: 7,
      salary: '$115,137 - $124,622 p.a. plus 17% super',
      subClassification: 'Programme & Project Management',
      teaser:
        'Bring your project management experience to Australian BioCommons’ Human Genome Informatics team and support us in managing our portfolio of projects.',
      title: 'Project Manager',
      workType: 'Full time',
      signals: ['urgentHire'],
    },
    {
      area: 'CBD & Inner Suburbs',
      branding: {
        jdpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/51c7892b-a050-43d3-9ff2-057d35677afe.1/jdpLogo',
        serpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/51c7892b-a050-43d3-9ff2-057d35677afe.1/serpLogo',
        cover:
          'https://image-service-cdn.seek.com.au/99381c4b07b590ad6cf19175ada60d2e7d6328b3/6cfa2352637d274976b8642af62ec05f56b7788e',
      },
      bulletPoints: [
        'High Salary + Amazing Workplace Culture',
        'Great opportunities for growth within the business!',
        'Flexible working hours ( Monday to Friday)',
      ],
      classification: 'Construction',
      companyName: 'Talent Right',
      displayType: 'promoted',
      listingDateDisplay: '3d ago',
      location: 'Melbourne',
      id: 1,
      salary: '$160,000 – $200,000 per year',
      subClassification: 'Project Management',
      teaser:
        'We are looking for a seasoned Project Manager with a passion for healthcare office fitouts to join our Melbourne-based team!',
      title: 'Project Manager',
      workType: 'Full time',
      signals: ['new'],
    },
    {
      companyName: 'Public Skills Australia',
      area: 'CBD & Inner Suburbs',
      branding: {
        jdpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/72724dc3-25f1-4ddb-b212-7a5710a80584.1/jdpLogo',
        serpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/72724dc3-25f1-4ddb-b212-7a5710a80584.1/serpLogo',
      },
      bulletPoints: [
        'Play a key role in the establishment of Public Safety Skills Australia',
        '2 x Fixed Term 2 Year Contract- with possibility of extension',
        'Flexible working environment, start-up phase is likely to be office facing',
      ],
      classification: 'Consulting & Strategy',
      displayType: 'standout',
      listingDateDisplay: '18h ago',
      location: 'Melbourne',
      id: 2,
      salary: '$115,000 per year + superannuation',
      subClassification: 'Strategy & Planning',
      teaser:
        'Seeking 2 x Program Lead to join  Public Safety Skills Australia - supporting workforce planning and training development.',
      title: 'Program Lead',
      workType: 'Full time',
      signals: ['new'],
    },
    {
      companyName: 'Talent Right',
      area: 'CBD & Inner Suburbs',
      branding: {
        jdpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/51c7892b-a050-43d3-9ff2-057d35677afe.1/jdpLogo',
        serpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/51c7892b-a050-43d3-9ff2-057d35677afe.1/serpLogo',
        cover:
          'https://image-service-cdn.seek.com.au/99381c4b07b590ad6cf19175ada60d2e7d6328b3/6cfa2352637d274976b8642af62ec05f56b7788e',
      },
      bulletPoints: [
        'High Salary + Amazing Workplace Culture',
        'Great opportunities for growth within the business!',
        'Flexible working hours ( Monday to Friday)',
      ],
      classification: 'Construction',
      displayType: 'standout',
      listingDateDisplay: '3d ago',
      location: 'Melbourne',
      id: 3,
      salary: '$160,000 – $200,000 per year',
      subClassification: 'Project Management',
      teaser:
        'We are looking for a seasoned Project Manager with a passion for healthcare office fitouts to join our Melbourne-based team!',
      title: 'Project Manager',
      workType: 'Full time',
      signals: ['new', 'earlyApplicant'],
    },
    {
      area: 'CBD & Inner Suburbs',
      bulletPoints: [],
      classification: 'Construction',
      companyName: 'Kokoda Property',
      displayType: 'standard',
      listingDateDisplay: '4d ago',
      location: 'Melbourne',
      id: 18,
      salary: '',
      subClassification: 'Project Management',
      teaser:
        'Delivery of multiple construction projects to ensure they are completed on time, within budget and to the highest quality.',
      title: 'Assistant Project Manager',
      workType: 'Full time',
    },
    {
      area: 'CBD & Inner Suburbs',
      branding: {
        jdpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/19dee0c9-c3e7-eb55-7d8f-d5135ae3652f.1/jdpLogo',
        serpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/19dee0c9-c3e7-eb55-7d8f-d5135ae3652f.1/serpLogo',
        cover:
          'https://image-service-cdn.seek.com.au/71afba20d47e9457ffb547d5fca3f9067199fb93/553bfc2e256a7e8ad16ea1086bd8f17de6e8dfb9',
      },
      bulletPoints: [
        '6-month contract, good likelihood for extension',
        '$1000 inc. super pd. Flexible hybrid (WFH/CBD) work arrangement',
        'Fast-paced, high-visibility merger/acquisition project',
      ],
      classification: 'Information & Communication Technology',
      companyName: 'Robert Walters',
      displayType: 'standout',
      listingDateDisplay: '3d ago',
      location: 'Melbourne',
      id: 19,
      salary: '$950 - $1k p.d. + inc super, hybrid WFH/CBD',
      subClassification: 'Programme & Project Management',
      teaser:
        'Lead implementation of business stream integration into a Big4 bank. High visibility Project, exciting Integration. 6mo+, $1000/day inc. super',
      title: 'Implementation Manager',
      workType: 'Contract/Temp',
    },
    {
      area: 'CBD & Inner Suburbs',
      branding: {
        jdpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/bcc1f867-2f47-4480-8f5c-baea815615e8.1/jdpLogo',
        serpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/bcc1f867-2f47-4480-8f5c-baea815615e8.1/serpLogo',
        cover:
          'https://image-service-cdn.seek.com.au/763719354dd74d0c76cad863d062a8024da6d3be/42bf52e76925e2211c3d956332bf254f2157d3de',
      },
      bulletPoints: [
        'Market leader driving innovation in Health and Aged Care technology solutions',
        'Company vehicle, additional learning leave, great parental leave benefits, etc!',
        'Job security! Continuous in-house learning! Realistic growth opportunities!',
      ],
      classification: 'Construction',
      companyName: 'Rauland',
      displayType: 'standout',
      listingDateDisplay: '19h ago',
      location: 'Melbourne',
      id: 20,
      salary: '',
      subClassification: 'Project Management',
      teaser:
        'Deliver projects varying in nature, i.e. new builds, refurbishments and upgrades – across Victoria. Gain job security AND realistic career growth!',
      title: 'PROJECT MANAGER',
      workType: 'Full time',
    },
    {
      area: 'CBD & Inner Suburbs',
      branding: {
        jdpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/a22d2726-d16c-42fc-89ce-e8cf08b7e6fd.1/jdpLogo',
        serpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/a22d2726-d16c-42fc-89ce-e8cf08b7e6fd.1/serpLogo',
        cover:
          'https://image-service-cdn.seek.com.au/1d32a3e9500d0296715f9bcda611b9f8dcae9af6/849e16c81afc7f2ebd8e2e3d3db7fdf597191570',
      },
      bulletPoints: [],
      classification: 'Information & Communication Technology',
      companyName: 'Exceed Global',
      displayType: 'standout',
      listingDateDisplay: '3d ago',
      location: 'Melbourne',
      id: 21,
      salary: '',
      subClassification: 'Programme & Project Management',
      teaser:
        "Fantastic 6 month contract (VTE) in a leading technology company on a large infrastructure project for Australian's most iconic brand.",
      title: 'Project Manager',
      workType: 'Contract/Temp',
    },
    {
      area: 'CBD & Inner Suburbs',
      branding: {
        jdpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/310d5f8d-744c-4e27-bf39-3ae8f3817fd6.1/jdpLogo',
        serpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/310d5f8d-744c-4e27-bf39-3ae8f3817fd6.1/serpLogo',
        cover:
          'https://image-service-cdn.seek.com.au/1e3f9b6d24d15671beda108e594fb60356ce165c/cbbb65d54dbc17ddfaae1ee474be2250ec05eafa',
      },
      bulletPoints: [
        'Supported by a highly dedicated and passionate executive leadership team',
        'Strong career opportunities across the wider Victorian Public Service',
        'Pivotal role supporting the wider Victorian Community',
      ],
      classification: 'Government & Defence',
      companyName: 'Department of Transport VIC',
      displayType: 'standout',
      listingDateDisplay: '1d ago',
      location: 'Melbourne',
      id: 22,
      salary: '$175,731.00 - $238,997.00 Plus Superannuation',
      subClassification: 'Government - State',
      teaser:
        'The Senior Project Manager (Customer Channels) is responsible for coordinating management activity',
      title: 'Senior Project Manager Customer Channels',
      workType: 'Full time',
    },
  ];

  const savedSearches = [
    {
      id: 'search-1',
      title: 'Senior product designer',
      summary: 'Melbourne · Hybrid',
      newCount: 12,
    },
    {
      id: 'search-2',
      title: 'React developer',
      summary: 'Sydney · Remote',
      newCount: 4,
    },
    {
      id: 'search-3',
      title: 'UX researcher',
      summary: null as string | null,
      newCount: 2,
    },
  ];

  const savedJobs: Job[] = [
    {
      area: 'CBD & Inner Suburbs',
      branding: {
        jdpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/6375a8b2-fde6-3014-9675-f656a91df670.1/jdpLogo',
        serpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/6375a8b2-fde6-3014-9675-f656a91df670.1/serpLogo',
        cover:
          'https://image-service-cdn.seek.com.au/2c4fc560cf86acfb1a5c47176d9588dcc99967f4/1c056a984962480605a20a31bcae496022b57b25',
      },
      bulletPoints: [
        'Generous employee discounts available across JB Hi-Fi and The Good Guys',
        'Be part of a diverse, collaborative, and supportive team',
        'Flexible work arrangements / work from home',
      ],
      classification: 'Real Estate & Property',
      companyName: 'JB Hi-Fi',
      displayType: 'standout',
      listingDateDisplay: '10d ago',
      location: 'Melbourne',
      id: 10,
      salary: 'Competitive salary, great staff discounts & more!',
      subClassification: 'Retail & Property Development',
      teaser:
        'Be part of Australia’s fastest growing and largest consumer electronics retailing group - over 300 stores and 13,000 employees. Melbourne CBD + WFH',
      title: 'National Project Manager',
      workType: 'Full time',
      signals: [],
    },
    {
      area: 'CBD & Inner Suburbs',
      branding: {
        jdpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/3e490b9b-35af-af1c-2484-5a79324d1647.1/jdpLogo',
        serpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/3e490b9b-35af-af1c-2484-5a79324d1647.1/serpLogo',
      },
      bulletPoints: [
        'Flexible leave programs: purchase additional A/L',
        'Diversity, complexity & opportunity! Career growth across a national network',
        'Discounts on selected private health insurances, fitness passports and more!',
      ],
      classification: 'Information & Communication Technology',
      companyName: 'Ramsay Health Care',
      displayType: 'standout',
      listingDateDisplay: '18h ago',
      location: 'Melbourne',
      id: 11,
      salary: 'Join our dedicated team! Make a difference today!',
      subClassification: 'Programme & Project Management',
      teaser:
        'Provide end-to-end leadership of project delivery | Join a growing Digital Delivery team | Position can be based in Sydney or Melbourne!',
      title: 'Senior Project Manager',
      workType: 'Full time',
      signals: ['urgentHire'],
    },
    {
      area: 'CBD & Inner Suburbs',
      branding: {
        jdpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/898a12d0-2ea0-4df9-bd26-06bd4fe99410.1/jdpLogo',
        serpLogo:
          'https://bx-branding-gateway.cloud.seek.com.au/898a12d0-2ea0-4df9-bd26-06bd4fe99410.1/serpLogo',
        cover:
          'https://image-service-cdn.seek.com.au/41e2b8797da01cc2c987a228a58522a0c7d48b8b/1c056a984962480605a20a31bcae496022b57b25',
      },
      bulletPoints: [
        'An opportunity to develop strong project management capability',
        'Play a crucial role in a high-profile program of work to inspire our customers',
        'Enjoy workplace flexibility that allows for true balance between life and work',
      ],
      classification: 'Information & Communication Technology',
      companyName: 'David Jones',
      displayType: 'standout',
      listingDateDisplay: '1h ago',
      location: 'Melbourne',
      id: 12,
      salary: 'Competitive salary + flexible working',
      subClassification: 'Programme & Project Management',
      teaser:
        'Deliver the POS implementation as part of a multifaceted program of store and omnichannel refurbishment projects for David Jones.',
      title: 'Project Manager - POS Implementation',
      workType: 'Contract/Temp',
      signals: ['earlyApplicant', 'urgentHire', 'expiringSoon'],
    },
  ];

  return (
    <Stack space="xxsmall">
      <PageBlock width="large">
        <Box paddingY="small">
          <Columns space="large" alignY="center" collapseBelow="tablet">
            <Column width="content">
              <Link href="#" aria-label="SEEK home">
                <SeekLogo />
              </Link>
            </Column>
            <Column>
              <Inline
                space="large"
                reverse={false}
                collapseBelow="tablet"
                alignY="center"
              >
                <Text size="small">Job search</Text>
                <Text size="small">People search</Text>
                <Text size="small">Career advice</Text>
                <Text size="small">Companies</Text>
                <Text size="small">Recruiters</Text>
                <Text size="small">Community</Text>
              </Inline>
            </Column>
            <Column width="content">
              <Text tone="formAccent">Employer site</Text>
            </Column>
          </Columns>
        </Box>
      </PageBlock>
      <Box
        className={styles.heroBackground}
        position="relative"
        overflow="hidden"
      >
        <Box
          className={styles.heroDecor}
          position="absolute"
          inset={0}
          overflow="hidden"
          aria-hidden
        >
          <Box
            display="flex"
            width="full"
            height="full"
            justifyContent="center"
          >
            <Box marginX="xlarge" className={styles.heroCenterSpacer} />

            <Box />
          </Box>
        </Box>

        <PageBlock width="large">
          <Box position="relative" paddingTop="small">
            <Stack space="small">
              <Columns
                space={{ mobile: 'medium', tablet: 'xxsmall' }}
                collapseBelow="tablet"
                alignY="bottom"
              >
                <Column width="2/3">
                  <Columns
                    space="xxsmall"
                    collapseBelow="tablet"
                    alignY="bottom"
                  >
                    <Column>
                      <TextField
                        label=" "
                        placeholder="Enter keywords"
                        value={what}
                        onChange={(e) => setWhat(e.currentTarget.value)}
                      />
                    </Column>
                  </Columns>
                </Column>

                <Column>
                  <Autosuggest
                    id="location"
                    label=" "
                    placeholder="Enter suburb, city, or region"
                    value={location}
                    onChange={setLocation}
                    suggestions={[
                      { text: 'Adelaide' },
                      { text: 'Brisbane' },
                      { text: 'Darwin' },
                      { text: 'Hobart' },
                      { text: 'Melbourne' },
                      { text: 'Perth' },
                      { text: 'Sydney' },
                    ]}
                  />
                </Column>

                <Column width="content">
                  <Button tone="brandAccent">SEEK</Button>
                </Column>
              </Columns>
            </Stack>
          </Box>
        </PageBlock>

        {/* Recent searches moved below hero */}
      </Box>

      <PageBlock width="large">
        <Box paddingTop="xxsmall" paddingBottom="medium">
          <Box
            display="flex"
            flexWrap={{ mobile: 'nowrap', tablet: 'wrap' }}
            gap="xsmall"
          >
            <Box display="flex" overflow={overflowMode ?? 'auto'} width="full">
              <Box display="flex" gap="xsmall">
                {[
                  { title: 'Engineer jobs', location: 'Australia' },
                  { title: 'Design jobs', location: 'Melbourne' },
                  { title: 'Product Management jobs', location: 'Hong Kong' },
                ].map((job) => (
                  <Box key={`${job.title}-${job.location}`}>
                    <Button tone="neutral" variant="soft" size="small">
                      <Box
                        component="span"
                        textAlign="left"
                        className={
                          recentSearchWhiteSpace === 'nowrap'
                            ? styles.recentSearchText
                            : undefined
                        }
                      >
                        <Columns component="span" space="xsmall">
                          <Column width="content">
                            <IconHistory />
                          </Column>
                          <Column>
                            {job.title}
                            {' · '}
                            {job.location}
                          </Column>
                        </Columns>
                      </Box>
                    </Button>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>
      </PageBlock>

      <Hidden above="tablet">
        <PageBlock width="large">
          <Inline space="none" collapseBelow="tablet" reverse={false}>
            <Tiles space="xsmall" columns={2}>
              <Button variant="soft" size="small">
                Saved Searches
              </Button>
              <Button variant="soft" size="small">
                Saved Jobs
              </Button>
            </Tiles>
          </Inline>
        </PageBlock>
      </Hidden>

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
                    <Box component="span" display="inline" {...triggerProps}>
                      <IconInfo size="xsmall" tone="secondary" />
                    </Box>
                  )}
                </TooltipRenderer>
              </Inline>
              <Stack space="xsmall">
                {recommendedJobs.map((job) => (
                  <JobCard key={job.id} job={job} logoPosition="side" />
                ))}
              </Stack>
            </Stack>
          </Column>

          <Column width="2/5" hideBelow="desktop">
            <Stack space="xlarge">
              <Stack space="small">
                <Text
                  icon={<IconAI tone="brandAccent" />}
                  weight="strong"
                  size="large"
                >
                  Want better job recommendations?
                </Text>

                <Card>
                  <Stack space="small">
                    <Text>
                      Tell us what you would change about these recommendations.
                      Include any must-haves or things to avoid.
                    </Text>

                    <Textarea
                      aria-label="Interests input"
                      placeholder="I only want to work remotely, with no in-office expectations."
                      value={refinementPrompt}
                      onChange={(e) =>
                        setRefinementPrompt(e.currentTarget.value)
                      }
                    />

                    <Inline space="none" align="right">
                      <Button variant="soft" icon={<IconAI />}>
                        Refine recommendations
                      </Button>
                    </Inline>
                  </Stack>
                </Card>
              </Stack>

              <Stack space="small">
                <Heading level="4" weight="weak">
                  Saved searches
                </Heading>
                <Stack space="xsmall">
                  {savedSearches.map((item) => (
                    <Box
                      key={item.id}
                      boxShadow="borderNeutralLight"
                      borderRadius="large"
                      padding="medium"
                    >
                      <Columns space="small" alignY="center">
                        <Column width="content">
                          <IconSearch />
                        </Column>
                        <Column>
                          <Spread space="small" alignY="center">
                            <Box display="block" minWidth={0}>
                              <Stack space="xxsmall">
                                <Text size="small" weight="strong" maxLines={1}>
                                  {item.title}
                                </Text>
                                {item.summary ? (
                                  <Text
                                    size="xsmall"
                                    tone="secondary"
                                    maxLines={1}
                                  >
                                    {item.summary}
                                  </Text>
                                ) : null}
                              </Stack>
                            </Box>
                            <Badge tone="positive" bleedY>
                              {item.newCount} new
                            </Badge>
                          </Spread>
                        </Column>
                      </Columns>
                    </Box>
                  ))}
                </Stack>

                <Text align="right">
                  <TextLink
                    weight="weak"
                    href="#"
                    icon={<IconArrow direction="right" />}
                    iconPosition="trailing"
                  >
                    View all (6)
                  </TextLink>
                </Text>
              </Stack>

              <Stack space="small">
                <Heading level="4" weight="weak">
                  Saved jobs
                </Heading>
                <Stack space="xsmall">
                  {savedJobs.map((item) => (
                    <SavedJobCard key={item.id} job={item} />
                  ))}
                </Stack>

                <Text align="right">
                  <TextLink
                    weight="weak"
                    href="#"
                    icon={<IconArrow direction="right" />}
                    iconPosition="trailing"
                  >
                    View all (6)
                  </TextLink>
                </Text>
              </Stack>
            </Stack>
          </Column>
        </Columns>
      </PageBlock>

      <PageBlock width="large">
        <Columns space="small" collapseBelow="tablet" alignY="center">
          <Column>
            <Box
              background="brandAccent"
              borderRadius="xlarge"
              overflow="hidden"
            >
              <Columns space="none" alignY="center" collapseBelow="wide">
                <Column>
                  <Box
                    paddingTop={{ mobile: 'gutter', wide: 'none' }}
                    paddingX={{ mobile: 'gutter', wide: 'xlarge' }}
                  >
                    <Stack space="gutter">
                      <Stack space="small">
                        <Heading level="3">
                          “Hello” Find a better job and salary.
                        </Heading>
                      </Stack>
                      <Inline
                        space="none"
                        reverse={false}
                        collapseBelow="tablet"
                      >
                        <Button
                          tone="neutral"
                          variant="solid"
                          icon={<IconArrow direction="right" />}
                          iconPosition="trailing"
                        >
                          Search jobs
                        </Button>
                      </Inline>
                    </Stack>
                  </Box>
                </Column>
                <Column>
                  <Box className={styles.promoImageJobs} />
                </Column>
              </Columns>
            </Box>
          </Column>

          <Column>
            <Box
              background="neutralLight"
              borderRadius="xlarge"
              overflow="hidden"
            >
              <Columns space="none" alignY="center" collapseBelow="wide">
                <Column>
                  <Box
                    paddingTop={{ mobile: 'gutter', wide: 'none' }}
                    paddingX={{ mobile: 'gutter', wide: 'xlarge' }}
                  >
                    <Stack space="gutter">
                      <Stack space="small">
                        <Heading level="3">
                          “Hello” Find the right person, faster.
                        </Heading>
                      </Stack>
                      <Inline
                        space="none"
                        reverse={false}
                        collapseBelow="tablet"
                      >
                        <Button
                          tone="brandAccent"
                          variant="solid"
                          icon={<IconArrow direction="right" />}
                          iconPosition="trailing"
                        >
                          Find people
                        </Button>
                      </Inline>
                    </Stack>
                  </Box>
                </Column>
                <Column>
                  <Box className={styles.promoImagePeople} />
                </Column>
              </Columns>
            </Box>
          </Column>
        </Columns>
      </PageBlock>

      <Hidden below="desktop">
        <PageBlock width="large">
          <Stack space="medium">
            <Text weight="strong">Quick Search</Text>
            {[
              {
                title: 'Classifications',
                items: [
                  'Accounting',
                  'Education & Training',
                  'Government & Defence',
                  'Healthcare & Medical',
                  'Sales',
                ],
                viewAll: true,
              },
              {
                title: 'Major cities',
                items: [
                  'Sydney',
                  'Melbourne',
                  'Brisbane',
                  'Gold Coast',
                  'Perth',
                  'Adelaide',
                  'Hobart',
                  'Darwin',
                  'Canberra',
                ],
                viewAll: false,
              },
              {
                title: 'Other',
                items: [
                  'Covid 19',
                  'Graduate / Entry level',
                  'Volunteer',
                  'Search by Recruiter',
                ],
                viewAll: false,
              },
            ].map((quick) => (
              <Columns key={quick.title} space="medium">
                <Column width="content">
                  <Text size="small">{quick.title}</Text>
                </Column>
                <Column>
                  <Inline
                    space="medium"
                    reverse={false}
                    collapseBelow="tablet"
                    alignY="center"
                  >
                    {quick.items.map((item) => (
                      <Text key={item} size="small" tone="secondary">
                        <TextLink weight="weak" href="#">
                          {item}
                        </TextLink>
                      </Text>
                    ))}
                    {quick.viewAll ? (
                      <Text size="small" tone="secondary">
                        <TextLink
                          weight="weak"
                          href="#"
                          icon={<IconChevron />}
                          iconPosition="trailing"
                        >
                          View all
                        </TextLink>
                      </Text>
                    ) : null}
                  </Inline>
                </Column>
              </Columns>
            ))}
          </Stack>
        </PageBlock>
      </Hidden>
    </Stack>
  );
}
