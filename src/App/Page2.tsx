// @ts-nocheck — Ported prototype; types deferred while Braid APIs evolve.
/* eslint-disable -- verbatim FY27 prototype port */
import {
  Actions,
  Alert,
  Bleed,
  Box,
  Button,
  Card,
  Checkbox,
  Column,
  Columns,
  ContentBlock,
  Divider,
  Drawer,
  Dropdown,
  Heading,
  Hidden,
  IconAdd,
  IconBookmark,
  IconChevron,
  IconHelp,
  IconLocation,
  IconMoney,
  IconNewWindow,
  IconWorkExperience,
  Inline,
  MenuItem,
  MenuItemLink,
  MenuRenderer,
  OverflowMenu,
  Page,
  PageBlock,
  Pagination,
  Secondary,
  Stack,
  Strong,
  Tab,
  TabPanel,
  TabPanels,
  Tabs,
  TabsProvider,
  Tag,
  Text,
  TextField,
  TextLink,
  Tiles,
  TooltipRenderer,
} from 'braid-design-system';
import { vars } from 'braid-design-system/css';
import { useState } from 'react';

interface Candidate {
  name: string;
  initial: string;
  foreground: string;
  background: string;
  role1: string;
  company1: string;
  from1: string;
  to1: string;
  tenure1: string;
  role2: string;
  company2: string;
  from2: string;
  to2: string;
  tenure2: string;
  updated: string;
  salary: string;
  location: string;
}

interface WorkHistoryItem {
  role: string;
  company: string;
  from: string;
  to: string;
  tenure: string;
  description: string;
}

interface EducationItem {
  name: string;
  value: string | string[];
}

interface StatusItem {
  name: string;
  value: string;
}

interface SimilarCandidate {
  name: string;
  role1: string;
  company1: string;
  updated: string;
}

const initialCandidates: Candidate[] = [
  {
    name: 'Riyaz Bhada',
    initial: 'RB',
    foreground: '#095863',
    background: '#BEEFF3',
    role1: 'Design Manager',
    company1: 'Levitch Design Australia',
    from1: 'May 2017',
    to1: '',
    tenure1: '6 yrs 1 mo',
    role2: 'Director, design',
    company2: 'Perfect Practice',
    from2: 'Jan 2012',
    to2: 'Apr 2017',
    tenure2: '5 yrs 3 mos',
    updated: '1 yr ago',
    salary: 'AUD 150,000+ annually',
    location: 'Blacktown, NSW, AU',
  },
  {
    name: 'Joseph Thomas',
    initial: 'JT',
    foreground: '#241A83',
    background: '#D8D0FA',
    role1: 'Design Engineer',
    company1: 'JRA',
    from1: 'Mar 2022',
    to1: '',
    tenure1: '2 yrs 2mos',
    role2: 'Design Engineer',
    company2: 'A Electrical',
    from2: 'Feb 2014',
    to2: 'Feb 2018',
    tenure2: '4 yrs',
    updated: '1 yr ago',
    salary: 'AUD 123,000+ annually',
    location: 'Taylor, ACT, AU',
  },
  {
    name: 'Joanne Mclean',
    initial: 'JM',
    foreground: '#945B07',
    background: '#FEF0BC',
    role1: 'Design Role',
    company1: 'NSW Department of Customer Service',
    from1: 'Feb 2020',
    to1: '',
    tenure1: '4 yrs, 3mos',
    role2: 'Design Lead',
    company2: 'WAVE Design',
    from2: 'Oct 2017',
    to2: 'Feb 2020',
    tenure2: '2 yrs 3 mos',
    updated: '8mos ago',
    salary: 'AUD 80,000+',
    location: 'Sydney, NSW, AU',
  },
  {
    name: 'Georgia Knight',
    initial: 'GK',
    foreground: '#125113',
    background: '#C8EDC8',
    role1: 'Property Manager',
    company1: 'Nelson Alexander Real Estate',
    from1: 'Dec 2020',
    to1: '',
    tenure1: '3 yrs 5 mos',
    role2: 'Property Manager',
    company2: 'Brad Teal Real Estate',
    from2: 'Oct 2017',
    to2: 'Oct 2020',
    tenure2: '3 yrs',
    updated: '1y ago',
    salary: 'Undisclosed',
    location: 'Rosanna, Melbourne VIC, AU',
  },
];

const workHistory: WorkHistoryItem[] = [
  {
    role: 'Design Manager',
    company: 'Levitch Design Australia',
    from: 'May 2017',
    to: '',
    tenure: '6 yrs 1 mo',
    description:
      'Special Project Collaboration with Levitch, Design Manger, Advanced Design Teaching, Businesses Management and Creation, Outreach program, Graphic Design, Annual Reports, VR Developement, 3D Asset Creation for AI Simulation, Marketing 3D, Client Communication and Relationships.',
  },
  {
    role: 'Director, design',
    company: 'Perfect Practice',
    from: 'Jan 2012',
    to: 'Apr 2017',
    tenure: '5 yrs 3 mos',
    description:
      'In this role I was involved with very complex tasks which revolved around VR scenes, high resolution models and textures, app creation, and AI robots for Perfect Practice.',
  },
  {
    role: 'Freelance Designer',
    company: 'Riyaz Bhada Design',
    from: 'Sept 2016',
    to: 'Now',
    tenure: '7 yrs 7 mos',
    description:
      'Freelance design involving of 3D modelling, rendering, and graphic design.',
  },
  {
    role: 'Design Tutor',
    company: 'Queensland University of Technology',
    from: 'Aug 2014',
    to: 'Aug 2016',
    tenure: '2 yrs',
    description: 'Design tutor for theory and design visualization.',
  },
];

const education: EducationItem[] = [
  {
    name: 'Education & Qualifications',
    value: 'Bachelor of Industrial Design (Honours)',
  },
  {
    name: 'Credentials',
    value: '-',
  },
  {
    name: 'Skills',
    value: [
      '3D Digital Modelling',
      '3D Prop Creation',
      'Blender',
      'Client Relations',
      'Collaboration',
      'Concept Design',
      'Experience Design',
      'Graphic Design',
      'Illustrator',
      'InDesign',
      'Industrial Design',
      'Keyshot',
      'Photoshop',
      'Physical Model Making',
      'Project Management',
      'Rendering',
      'SketchUp',
      'Substance Painter',
      'Teaching',
      'Team worker',
      'Unity',
      'VR',
    ],
  },
  {
    name: 'Languages',
    value: '-',
  },
];

const status: StatusItem[] = [
  {
    name: 'Current industry',
    value: 'Manufacturing > Automotive',
  },
  {
    name: 'Availability',
    value: '4 week notice period',
  },
  {
    name: 'Right to work in AU',
    value: 'Permanent work rights with no restrictions',
  },
  {
    name: 'Work type',
    value: 'Full time',
  },
  {
    name: 'Current location',
    value: 'Brisbane QLD, AU',
  },
];

const similar: SimilarCandidate[] = [
  {
    name: 'Joseph Thomas',
    role1: 'Design Engineer',
    company1: 'JRA',
    updated: 'over a year ago',
  },
  {
    name: 'Joanne Mclean',
    role1: 'Design Role',
    company1: 'NSW Department of Customer Service',
    updated: '8 mos ago',
  },
  {
    name: 'Georgia Knight',
    role1: 'Property Manager',
    company1: 'Nelson Alexander Real Estate',
    updated: 'over a year ago',
  },
  {
    name: 'David Wicks',
    role1: 'Design Leads',
    company1: 'Impressu Print Group',
    updated: 'over a year ago',
  },
];

interface EmployerHeaderProps {
  companyName: string;
}

function EmployerHeader({ companyName }: EmployerHeaderProps) {
  return (
    <Box
      paddingY={{ mobile: 'small', desktop: 'small' }}
      style={{
        borderBottomWidth: vars.borderWidth.standard,
        borderStyle: 'solid',
        borderColor: vars.borderColor.neutralLight,
      }}
    >
      <PageBlock>
        <Columns alignY="center" space="small">
          <Column>
            <Inline space="large" alignY="center">
              <Box>
                <svg
                  style={{
                    height: 40,
                  }}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 170.079 68.031"
                  y="0px"
                  x="0px"
                >
                  <g
                    style={{
                      fill: '#000',
                    }}
                  >
                    <path d="M86.641,45.601c-3.697,0-7.037-0.408-10.012-3.385l3.834-3.833c1.942,1.938,4.467,2.208,6.269,2.208 c2.031,0,4.148-0.675,4.148-2.434c0-1.174-0.629-1.985-2.479-2.167l-3.699-0.36c-4.24-0.404-6.854-2.253-6.854-6.586 c0-4.869,4.282-7.485,9.064-7.485c3.653,0,6.72,0.632,8.976,2.75l-3.607,3.653c-1.354-1.217-3.43-1.576-5.459-1.576 c-2.344,0-3.336,1.082-3.336,2.254c0,0.857,0.361,1.85,2.436,2.03l3.7,0.361c4.643,0.45,6.992,2.932,6.992,6.9 C96.612,43.118,92.19,45.601,86.641,45.601z" />
                    <path d="M104.548,35.405c0,3.022,1.85,5.232,5.143,5.232c2.568,0,3.832-0.722,5.32-2.21l3.564,3.472 c-2.391,2.392-4.691,3.701-8.932,3.701c-5.547,0-10.867-2.526-10.867-12.045c0-7.668,4.148-11.997,10.236-11.997 c6.539,0,10.238,4.783,10.238,11.232v2.614H104.548z M112.938,28.863c-0.635-1.396-1.943-2.434-3.926-2.434 c-1.986,0-3.293,1.038-3.924,2.434c-0.361,0.859-0.494,1.491-0.541,2.529h8.932C113.433,30.354,113.298,29.723,112.938,28.863z" />
                    <path d="M127.685,35.405c0,3.022,1.852,5.232,5.141,5.232c2.572,0,3.836-0.722,5.324-2.21l3.562,3.472 c-2.391,2.392-4.691,3.701-8.93,3.701c-5.549,0-10.871-2.526-10.871-12.045c0-7.668,4.15-11.997,10.24-11.997 c6.539,0,10.238,4.783,10.238,11.232v2.614H127.685z M136.075,28.863c-0.633-1.396-1.941-2.434-3.924-2.434 c-1.986,0-3.295,1.038-3.926,2.434c-0.361,0.859-0.496,1.491-0.541,2.529h8.932C136.571,30.354,136.435,29.723,136.075,28.863z" />
                    <path d="M160.339,45.331l-5.77-9.792l-2.486,2.802v6.99h-5.861V13.214h5.861v18.224l7.805-9.608h7.084l-8.391,9.473l9.02,14.029 H160.339z" />
                  </g>
                  <path
                    style={{
                      fill: '#0D3880',
                    }}
                    d="M34.015,1.51c-17.952,0-32.506,14.552-32.506,32.507c0,17.952,14.554,32.505,32.506,32.505 c17.958,0,32.508-14.553,32.508-32.505C66.523,16.062,51.972,1.51,34.015,1.51z M8.262,41.733c-0.281,0-0.511-0.226-0.511-0.504 c0-0.281,0.229-0.511,0.511-0.511c0.278,0,0.504,0.229,0.504,0.511C8.766,41.508,8.541,41.733,8.262,41.733z M8.262,34.907 c-0.281,0-0.511-0.229-0.511-0.51s0.229-0.509,0.511-0.509c0.278,0,0.504,0.228,0.504,0.509S8.541,34.907,8.262,34.907z M8.262,28.077c-0.281,0-0.511-0.229-0.511-0.509c0-0.281,0.229-0.507,0.511-0.507c0.278,0,0.504,0.226,0.504,0.507 C8.766,27.849,8.541,28.077,8.262,28.077z M11.764,41.991c-0.422,0-0.762-0.342-0.762-0.762c0-0.422,0.34-0.765,0.762-0.765 c0.421,0,0.762,0.343,0.762,0.765C12.526,41.649,12.186,41.991,11.764,41.991z M11.764,35.158c-0.422,0-0.762-0.339-0.762-0.761 c0-0.42,0.34-0.761,0.762-0.761c0.421,0,0.762,0.341,0.762,0.761C12.526,34.819,12.186,35.158,11.764,35.158z M11.764,28.33 c-0.422,0-0.762-0.341-0.762-0.762c0-0.422,0.34-0.763,0.762-0.763c0.421,0,0.762,0.341,0.762,0.763 C12.526,27.989,12.186,28.33,11.764,28.33z M15.867,42.246c-0.562,0-1.019-0.455-1.019-1.017c0-0.561,0.457-1.018,1.019-1.018 c0.558,0,1.016,0.457,1.016,1.018C16.882,41.791,16.424,42.246,15.867,42.246z M15.867,35.412c-0.562,0-1.019-0.453-1.019-1.015 c0-0.562,0.457-1.016,1.019-1.016c0.558,0,1.016,0.453,1.016,1.016C16.882,34.959,16.424,35.412,15.867,35.412z M15.867,28.583 c-0.562,0-1.019-0.451-1.019-1.015c0-0.562,0.457-1.016,1.019-1.016c0.558,0,1.016,0.453,1.016,1.016 C16.882,28.132,16.424,28.583,15.867,28.583z M20.18,42.497c-0.702,0-1.27-0.567-1.27-1.268c0-0.705,0.568-1.27,1.27-1.27 c0.704,0,1.27,0.564,1.27,1.27C21.45,41.93,20.884,42.497,20.18,42.497z M20.18,35.669c-0.702,0-1.27-0.568-1.27-1.271 s0.568-1.269,1.27-1.269c0.704,0,1.27,0.565,1.27,1.269S20.884,35.669,20.18,35.669z M20.18,28.84c-0.702,0-1.27-0.568-1.27-1.271 s0.568-1.271,1.27-1.271c0.704,0,1.27,0.567,1.27,1.271S20.884,28.84,20.18,28.84z M25.234,42.752c-0.842,0-1.523-0.681-1.523-1.522 c0-0.845,0.682-1.523,1.523-1.523c0.84,0,1.522,0.679,1.522,1.523C26.756,42.071,26.074,42.752,25.234,42.752z M25.234,35.922 c-0.842,0-1.523-0.684-1.523-1.524c0-0.842,0.682-1.523,1.523-1.523c0.84,0,1.522,0.682,1.522,1.523 C26.756,35.238,26.074,35.922,25.234,35.922z M25.234,29.093c-0.842,0-1.523-0.683-1.523-1.524s0.682-1.525,1.523-1.525 c0.84,0,1.522,0.684,1.522,1.525S26.074,29.093,25.234,29.093z M30.523,43.005c-0.983,0-1.778-0.792-1.778-1.775 c0-0.982,0.795-1.78,1.778-1.78c0.985,0,1.779,0.798,1.779,1.78C32.302,42.213,31.508,43.005,30.523,43.005z M30.523,36.176 c-0.983,0-1.778-0.796-1.778-1.778s0.795-1.776,1.778-1.776c0.985,0,1.779,0.794,1.779,1.776S31.508,36.176,30.523,36.176z M30.523,29.346c-0.983,0-1.778-0.796-1.778-1.777s0.795-1.776,1.778-1.776c0.985,0,1.779,0.795,1.779,1.776 S31.508,29.346,30.523,29.346z M36.812,56.922c-1.121,0-2.027-0.911-2.027-2.034c0-1.119,0.906-2.027,2.027-2.027 c1.125,0,2.035,0.908,2.035,2.027C38.847,56.011,37.938,56.922,36.812,56.922z M36.812,50.091c-1.121,0-2.027-0.91-2.027-2.03 c0-1.122,0.906-2.036,2.027-2.036c1.125,0,2.035,0.914,2.035,2.036C38.847,49.181,37.938,50.091,36.812,50.091z M36.812,43.26 c-1.121,0-2.027-0.909-2.027-2.03c0-1.123,0.906-2.033,2.027-2.033c1.125,0,2.035,0.91,2.035,2.033 C38.847,42.351,37.938,43.26,36.812,43.26z M36.812,36.43c-1.121,0-2.027-0.91-2.027-2.032c0-1.124,0.906-2.03,2.027-2.03 c1.125,0,2.035,0.906,2.035,2.03C38.847,35.52,37.938,36.43,36.812,36.43z M36.812,29.6c-1.121,0-2.027-0.908-2.027-2.031 c0-1.122,0.906-2.031,2.027-2.031c1.125,0,2.035,0.909,2.035,2.031C38.847,28.691,37.938,29.6,36.812,29.6z M36.812,22.77 c-1.121,0-2.027-0.912-2.027-2.032c0-1.123,0.906-2.03,2.027-2.03c1.125,0,2.035,0.907,2.035,2.03 C38.847,21.857,37.938,22.77,36.812,22.77z M36.812,15.938c-1.121,0-2.027-0.91-2.027-2.029c0-1.123,0.906-2.033,2.027-2.033 c1.125,0,2.035,0.91,2.035,2.033C38.847,15.027,37.938,15.938,36.812,15.938z M43.342,50.3c-1.233,0-2.238-1.002-2.238-2.239 c0-1.239,1.004-2.242,2.238-2.242c1.24,0,2.243,1.003,2.243,2.242C45.585,49.298,44.582,50.3,43.342,50.3z M43.342,43.469 c-1.233,0-2.238-1.003-2.238-2.239c0-1.239,1.004-2.242,2.238-2.242c1.24,0,2.243,1.003,2.243,2.242 C45.585,42.466,44.582,43.469,43.342,43.469z M43.342,36.64c-1.233,0-2.238-1.004-2.238-2.242c0-1.237,1.004-2.238,2.238-2.238 c1.24,0,2.243,1.001,2.243,2.238C45.585,35.636,44.582,36.64,43.342,36.64z M43.342,29.807c-1.233,0-2.238-1.002-2.238-2.238 c0-1.238,1.004-2.24,2.238-2.24c1.24,0,2.243,1.002,2.243,2.24C45.585,28.805,44.582,29.807,43.342,29.807z M43.342,22.977 c-1.233,0-2.238-1.003-2.238-2.239c0-1.239,1.004-2.242,2.238-2.242c1.24,0,2.243,1.003,2.243,2.242 C45.585,21.974,44.582,22.977,43.342,22.977z M50.351,43.765c-1.393,0-2.517-1.126-2.517-2.517c0-1.389,1.124-2.516,2.517-2.516 c1.391,0,2.513,1.127,2.513,2.516C52.863,42.639,51.742,43.765,50.351,43.765z M50.351,36.933c-1.393,0-2.517-1.123-2.517-2.515 c0-1.386,1.124-2.517,2.517-2.517c1.391,0,2.513,1.131,2.513,2.517C52.863,35.81,51.742,36.933,50.351,36.933z M50.351,30.104 c-1.393,0-2.517-1.125-2.517-2.515c0-1.393,1.124-2.517,2.517-2.517c1.391,0,2.513,1.124,2.513,2.517 C52.863,28.979,51.742,30.104,50.351,30.104z M57.49,37.219c-1.519,0-2.756-1.234-2.756-2.754c0-1.523,1.238-2.757,2.756-2.757 c1.521,0,2.754,1.233,2.754,2.757C60.244,35.984,59.012,37.219,57.49,37.219z"
                  />
                </svg>
              </Box>
              <Hidden below="desktop">
                <Inline space="medium" alignY="center">
                  <Text size="small" weight="medium">
                    Talent Search
                  </Text>
                  <Text size="small" tone="secondary">
                    Talent Search by Job
                  </Text>
                  <Text size="small" tone="secondary">
                    Talent Pools
                  </Text>
                </Inline>
              </Hidden>
            </Inline>
          </Column>
          <Column width="content">
            <Inline space="medium">
              <Hidden below="tablet">
                <Text size="small" tone="secondary">
                  Credits 989,045 <IconNewWindow />
                </Text>
              </Hidden>
              <MenuRenderer
                align="right"
                offsetSpace="small"
                trigger={(triggerProps, { open }) => (
                  <Box userSelect="none" cursor="pointer" {...triggerProps}>
                    <Text size="small">
                      <Hidden below="tablet">{companyName} </Hidden>
                      <Hidden above="mobile">Menu </Hidden>
                      <IconChevron
                        direction={open ? 'up' : 'down'}
                        alignY="lowercase"
                      />
                    </Text>
                  </Box>
                )}
              >
                <MenuItem onClick={() => {}}>Button</MenuItem>
                <MenuItemLink href="#">Link</MenuItemLink>
              </MenuRenderer>
            </Inline>
          </Column>
        </Columns>
      </PageBlock>
    </Box>
  );
}

interface FooterTextProps {
  children: React.ReactNode;
}

function FooterText({ children }: FooterTextProps) {
  return (
    <Inline space="xsmall">
      <Text size="small">{children}</Text>
      <Hidden below="tablet" />
    </Inline>
  );
}

function EmployerFooter() {
  return (
    <Box paddingX="large" paddingY="large">
      <Stack
        align={{ mobile: 'left', tablet: 'center' }}
        space={{
          mobile: 'medium',
          tablet: 'medium',
        }}
      >
        <Inline
          space={{
            mobile: 'large',
            tablet: 'medium',
          }}
          collapseBelow="tablet"
          align={{
            mobile: 'left',
            tablet: 'center',
          }}
        >
          <FooterText>
            <TextLink weight="weak">Contact us</TextLink>
          </FooterText>
          <FooterText>
            Customer Service: <TextLink weight="weak">1300 658 700</TextLink>
          </FooterText>
          <FooterText>
            <TextLink weight="weak">Learn More</TextLink>
          </FooterText>
          <FooterText>
            <TextLink weight="weak">Privacy</TextLink>
          </FooterText>
          <FooterText>
            <TextLink weight="weak">Terms and Conditions</TextLink>
          </FooterText>
        </Inline>
        <Hidden above="mobile">
          <Divider />
        </Hidden>
        <Text size="small" tone="secondary">
          © SEEK 2024 All rights reserved
        </Text>
      </Stack>
    </Box>
  );
}

export function Page2() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchCandidate, setSearchCandidate] = useState('product design');
  const [locationDropdown, setLocationDropdown] = useState('SG');
  const [willingToRelocate, setWillingToRelocate] = useState(false);
  const [text2, setText2] = useState('');
  const candidates = initialCandidates;

  return (
    <>
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        closeLabel="Close Drawer"
        width="large"
      >
        <Box paddingTop="large">
          <Bleed top="xxxlarge" horizontal="large">
            <Box padding="gutter" background="brand">
              <Stack space="large">
                <Columns space="xsmall" alignY="center">
                  <Hidden below="tablet">
                    <Column width="content">
                      <Box
                        display="flex"
                        alignItems="center"
                        justifyContent="spaceBetween"
                      >
                        <Box
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                          borderRadius="full"
                          overflow="hidden"
                          style={{
                            border: '2px solid white',
                            background: '#BEEFF3',
                            height: 48,
                            width: 48,
                          }}
                        >
                          <Text weight="strong" size="small">
                            <span style={{ color: '#095863' }}>RB</span>
                          </Text>
                        </Box>
                      </Box>
                    </Column>
                  </Hidden>
                  <Column>
                    <Heading level="1">Riyaz Bhada</Heading>
                  </Column>
                  <Hidden above="mobile">
                    <Column width="content">
                      <OverflowMenu label="Options">
                        <MenuItem>Send job</MenuItem>
                        <MenuItem>Send message</MenuItem>
                        <MenuItem>Access CV</MenuItem>
                      </OverflowMenu>
                    </Column>
                  </Hidden>
                </Columns>
                <Stack space="small">
                  <Text icon={<IconWorkExperience tone="secondary" />}>
                    Design Manager at Levitch Design Australia
                  </Text>
                  <Text icon={<IconMoney tone="secondary" />}>
                    AUD 150,000+ annually
                  </Text>
                  <Text icon={<IconLocation tone="secondary" />}>
                    Blacktown, NSW, AU
                  </Text>
                </Stack>
                <Text size="small" tone="secondary">
                  Updated: 1 yr ago
                </Text>
                <Hidden below="tablet">
                  <Columns space="none" collapseBelow="tablet" alignY="center">
                    <Column>
                      <Actions>
                        <Button size="small" variant="ghost">
                          Send job
                        </Button>
                        <Button size="small" variant="ghost">
                          Send message
                        </Button>
                        <Button size="small" variant="ghost">
                          Access CV
                        </Button>
                      </Actions>
                    </Column>
                    <Column width="content">
                      <Inline>
                        <Button
                          size="small"
                          icon={<IconAdd />}
                          variant="transparent"
                        >
                          Add to pool
                        </Button>
                      </Inline>
                    </Column>
                  </Columns>
                </Hidden>

                <Hidden above="mobile">
                  <Inline>
                    <Button size="small" icon={<IconAdd />} variant="ghost">
                      Add to pool
                    </Button>
                  </Inline>
                </Hidden>
              </Stack>
            </Box>
          </Bleed>

          <Columns
            space={{ mobile: 'xlarge', desktop: 'large' }}
            collapseBelow="desktop"
          >
            <Column width="2/3">
              <Box paddingTop="xlarge">
                <TabsProvider>
                  <Stack space="xlarge">
                    <Tabs divider="full">
                      <Tab>Profile</Tab>
                      <Tab>CV Preview</Tab>
                      <Tab>No Interactions</Tab>
                    </Tabs>
                    <TabPanels>
                      <TabPanel>
                        <Stack space="xxlarge">
                          <Stack space="large">
                            <Heading level="3">Work History</Heading>
                            <Stack space="xlarge">
                              {workHistory.map(
                                ({
                                  role,
                                  company,
                                  from,
                                  to,
                                  tenure,
                                  description,
                                }) => (
                                  <Stack
                                    space="small"
                                    key={`${role}-${company}`}
                                  >
                                    <Stack space="small">
                                      <Text weight="medium">
                                        {role} at {company}
                                      </Text>
                                      <Text size="small" tone="secondary">
                                        {from} - {to || 'Now'} ({tenure})
                                      </Text>
                                    </Stack>
                                    <Text>{description}</Text>
                                  </Stack>
                                ),
                              )}
                            </Stack>
                          </Stack>
                          <Divider />

                          <Stack space="xlarge">
                            <Heading level="3">
                              Education/Qualifications, Credentials & Skills
                            </Heading>
                            <Box
                              component="dl"
                              display="flex"
                              flexDirection={['column', 'row']}
                              flexWrap="wrap"
                            >
                              {education.map(({ name, value }, index) => (
                                <Box key={name}>
                                  <Box
                                    component="dt"
                                    flexGrow={1}
                                    flexShrink={0}
                                    minWidth={0}
                                    style={{ width: '35%' }}
                                    paddingBottom={{
                                      mobile: 'small',
                                      tablet:
                                        index < education.length - 1
                                          ? 'medium'
                                          : 'none',
                                    }}
                                    paddingRight={{ tablet: 'small' }}
                                  >
                                    <Text weight="strong">{name}</Text>
                                  </Box>
                                  <Box
                                    component="dd"
                                    flexGrow={1}
                                    flexShrink={0}
                                    minWidth={0}
                                    style={{ width: '65%' }}
                                    paddingBottom={
                                      index < education.length - 1
                                        ? 'large'
                                        : 'none'
                                    }
                                  >
                                    {Array.isArray(value) ? (
                                      <Inline space="small">
                                        {value.map((s) => (
                                          <Tag key={s}>{s}</Tag>
                                        ))}
                                      </Inline>
                                    ) : (
                                      <Text>{value}</Text>
                                    )}
                                  </Box>
                                </Box>
                              ))}
                            </Box>
                          </Stack>

                          <Divider />

                          <Stack space="xlarge">
                            <Heading level="3">Current Status</Heading>
                            <Box
                              component="dl"
                              display="flex"
                              flexDirection={['column', 'row']}
                              flexWrap="wrap"
                            >
                              {status.map(({ name, value }, index) => (
                                <Box key={name}>
                                  <Box
                                    component="dt"
                                    flexGrow={1}
                                    flexShrink={0}
                                    minWidth={0}
                                    style={{ width: '35%' }}
                                    paddingBottom={{
                                      mobile: 'small',
                                      tablet:
                                        index < status.length - 1
                                          ? 'large'
                                          : 'none',
                                    }}
                                    paddingRight={{ tablet: 'small' }}
                                  >
                                    <Text weight="strong">{name}</Text>
                                  </Box>
                                  <Box
                                    component="dd"
                                    flexGrow={1}
                                    flexShrink={0}
                                    minWidth={0}
                                    style={{ width: '65%' }}
                                    paddingBottom={
                                      index < status.length - 1
                                        ? 'large'
                                        : 'none'
                                    }
                                  >
                                    <Text>{value}</Text>
                                  </Box>
                                </Box>
                              ))}
                            </Box>
                          </Stack>
                        </Stack>
                      </TabPanel>
                      <TabPanel>
                        <Stack space="xlarge">
                          <Bleed
                            horizontal={{ mobile: 'medium', tablet: 'none' }}
                          >
                            <Alert tone="info">
                              <Text>
                                The information below has been drawn from
                                Riyaz's CV
                              </Text>
                            </Alert>
                          </Bleed>

                          <Stack space="large">
                            <Heading level="3">Work History from CV</Heading>
                            <Stack space="xlarge">
                              {[1, 2, 3, 4].map((i) => (
                                <Stack space="small" key={i}>
                                  <Text>
                                    <strong>Digital Designer</strong> at{' '}
                                    <strong>Rolls-Royce, MINICopper</strong>
                                  </Text>
                                  <Inline space="xxsmall">
                                    <Text>Jan 2019 to Jan 2020</Text>
                                    <Text tone="secondary">(1 year)</Text>
                                  </Inline>
                                </Stack>
                              ))}
                              <Divider />
                            </Stack>
                          </Stack>
                          <Stack space="large">
                            <Heading level="3">
                              Education/Qualifications from CV
                            </Heading>
                            <Stack space="small">
                              <Text weight="strong">Bachelor of Design</Text>
                              <Text tone="secondary">2018</Text>
                            </Stack>
                          </Stack>
                          <Divider />
                          <Stack space="large">
                            <Heading level="3">Skills from CV</Heading>
                            <Inline space="small">
                              <Tag>Graphic Design</Tag>
                              <Tag>Product Design</Tag>
                              <Tag>3D Modelling</Tag>
                              <Tag>Games</Tag>
                            </Inline>
                          </Stack>
                        </Stack>
                      </TabPanel>
                      <TabPanel>
                        <ContentBlock width="xsmall">
                          <Stack
                            align="center"
                            space={{ mobile: 'small', desktop: 'large' }}
                          >
                            <Box
                              style={{
                                height: 128,
                                width: 128,
                                background: '#f5f5f5',
                                borderRadius: '50%',
                              }}
                            />
                            <Stack space="medium" align="center">
                              <Heading level="3" align="center">
                                No interactions yet
                              </Heading>
                              <Text tone="secondary" align="center">
                                Start a conversation with Riyaz by using the
                                above functions and we will display them here
                                for you.
                              </Text>
                            </Stack>
                          </Stack>
                        </ContentBlock>
                      </TabPanel>
                    </TabPanels>
                    <Box paddingBottom="large" />
                  </Stack>
                </TabsProvider>
              </Box>
            </Column>
            <Column>
              <Bleed
                right="gutter"
                left={{ mobile: 'gutter', desktop: 'none' }}
              >
                <Box
                  background="neutralLight"
                  paddingTop={{ mobile: 'xlarge', desktop: 'xlarge' }}
                  paddingBottom="xxxlarge"
                  paddingX="gutter"
                  style={{ height: 'fit-content' }}
                >
                  <Stack space="medium">
                    <Text>
                      Candidates similar to Riyaz based on skills, role history,
                      industry experience and more.
                    </Text>
                    <Tiles
                      columns={{ mobile: 1, tablet: 2, desktop: 1 }}
                      space="xsmall"
                    >
                      {similar.map(({ name, role1, company1, updated }) => (
                        <Card height="full" key={name}>
                          <Box
                            display="flex"
                            flexDirection="column"
                            justifyContent="spaceBetween"
                            height="full"
                          >
                            <Stack space="small">
                              <Text weight="strong">{name}</Text>
                              <Stack space="large">
                                <Text size="small">
                                  {role1} at {company1}
                                </Text>
                              </Stack>
                            </Stack>
                            <Box paddingTop="medium">
                              <Text size="small" tone="secondary">
                                Updated {updated}
                              </Text>
                            </Box>
                          </Box>
                        </Card>
                      ))}
                    </Tiles>

                    <Text>
                      <TextLink href="#" hitArea="large">
                        See all <IconChevron direction="right" />
                      </TextLink>
                    </Text>
                  </Stack>
                </Box>
              </Bleed>
            </Column>
          </Columns>
        </Box>
      </Drawer>

      <Page footer={<EmployerFooter />}>
        <EmployerHeader companyName="HirerName" />

        <Box
          background="brand"
          paddingTop="large"
          paddingBottom="large"
          style={{
            borderBottomWidth: vars.borderWidth.standard,
            borderStyle: 'solid',
            borderColor: vars.borderColor.neutralLight,
          }}
        >
          <PageBlock width="large">
            <Stack space="small">
              <Columns space="medium" collapseBelow="wide" alignY="bottom">
                <Column width="1/3">
                  <TextField
                    label="Search for candidates"
                    value={searchCandidate}
                    onChange={(e) => setSearchCandidate(e.currentTarget.value)}
                    onClear={() => setSearchCandidate('')}
                    clearLabel="Clear field"
                    placeholder="Search by role titles, candidate name and companies"
                  />
                </Column>
                <Column>
                  <Columns
                    space={{ mobile: 'small', tablet: 'xxsmall' }}
                    collapseBelow="tablet"
                    alignY="bottom"
                  >
                    <Column width="content">
                      <Stack space="xsmall">
                        <Inline alignY="center" space="xxsmall">
                          <Text weight="medium" id="locationsLabel">
                            Locations
                          </Text>
                          <TooltipRenderer
                            tooltip={
                              <Text>
                                Select the market you'd like to search in and
                                enter one of more locations in that market
                              </Text>
                            }
                          >
                            {({ triggerProps }) => (
                              <Box
                                display="inlineBlock"
                                aria-label="Help"
                                {...triggerProps}
                              >
                                <Text>
                                  <IconHelp />
                                </Text>
                              </Box>
                            )}
                          </TooltipRenderer>
                        </Inline>
                        <Dropdown
                          aria-labelledby="locationsLabel"
                          onChange={(e) =>
                            setLocationDropdown(e.currentTarget.value)
                          }
                          value={locationDropdown}
                        >
                          <option>AU</option>
                          <option>SG</option>
                          <option>MY</option>
                        </Dropdown>
                      </Stack>
                    </Column>
                    <Column>
                      <TextField
                        placeholder="Search by suburb, city or region "
                        aria-label="Hidden label for field"
                        onChange={(e) => setText2(e.currentTarget.value)}
                        value={text2}
                      />
                    </Column>
                    <Column width="content">
                      <Box
                        paddingLeft={{ mobile: 'none', tablet: 'xxsmall' }}
                        display="flex"
                        alignItems="center"
                        justifyContent="flexStart"
                        style={{
                          height: 44,
                          gap: '32px',
                        }}
                      >
                        <Inline alignY="center" space="xxsmall">
                          <Checkbox
                            label="Willing to relocate"
                            checked={willingToRelocate}
                            onChange={() =>
                              setWillingToRelocate(!willingToRelocate)
                            }
                            size="standard"
                          />
                          <Text weight="medium">
                            <TooltipRenderer
                              placement="top"
                              tooltip={
                                <Text>
                                  Include candidates who've indicated they
                                  prefer to work in this location
                                </Text>
                              }
                            >
                              {({ triggerProps }) => (
                                <Box component="span" {...triggerProps}>
                                  <IconHelp title="Help" />
                                </Box>
                              )}
                            </TooltipRenderer>
                          </Text>
                        </Inline>
                      </Box>
                    </Column>
                  </Columns>
                </Column>
              </Columns>
              <Columns space="medium" collapseBelow="tablet" alignY="bottom">
                <Column>
                  <Inline space="small">
                    <Tag onClear={() => {}} clearLabel="Clear">
                      Sentosa Central Region, SG
                    </Tag>
                  </Inline>
                </Column>
                <Column width="content">
                  <Actions>
                    <Button tone="brandAccent" variant="solid">
                      SEEK
                    </Button>
                  </Actions>
                </Column>
              </Columns>
              <Box paddingTop="small">
                <Inline space="small">
                  <Text size="small" icon={<IconLocation />}>
                    Suggested locations
                  </Text>
                  <Text size="small">
                    <TextLink href="#">
                      Melbourne CBD & Inner Suburbs Melbourne VIC
                    </TextLink>
                  </Text>
                </Inline>
              </Box>
            </Stack>
          </PageBlock>
        </Box>

        <Box paddingTop="large">
          <PageBlock>
            <Stack space="medium">
              <Columns space="large">
                <Hidden below="tablet">
                  <Column width="content">
                    <Box
                      style={{
                        width: 230,
                      }}
                    >
                      <Stack space="small">
                        <Heading level="4">Filter by</Heading>
                        <Divider />
                        <Stack space="medium" dividers>
                          <Stack space="small">
                            <Text tone="secondary">
                              Keywords in CV / Profile
                            </Text>
                            <TextField
                              placeholder="e.g. digital AND sales"
                              aria-label="Hidden label for field"
                              onChange={(e) => setText2(e.currentTarget.value)}
                              value={text2}
                            />
                          </Stack>
                          <Inline space="xxsmall">
                            <Text weight="medium">Industry</Text>
                            <Box
                              background="positive"
                              style={{ width: 8, height: 8 }}
                              borderRadius="full"
                            />
                          </Inline>
                          <Text tone="secondary">Company</Text>
                          <Text tone="secondary">Approachable</Text>
                          <Text tone="secondary">Last updated</Text>
                          <Text tone="secondary">Salary</Text>
                          <Text tone="secondary">Work type</Text>
                          <Text tone="secondary">Right to work in SG</Text>
                          <Text tone="secondary">CV</Text>
                        </Stack>
                        <Divider />
                      </Stack>
                    </Box>
                  </Column>
                </Hidden>
                <Column>
                  <Stack space="medium">
                    <Hidden below="tablet">
                      <Columns space="gutter">
                        <Column>
                          <Inline space="small" alignY="center">
                            <Tag onClear={() => {}} clearLabel="Clear">
                              3 industries
                            </Tag>
                            <Text size="small">
                              <TextLink href="#" weight="weak">
                                Clear all
                              </TextLink>
                            </Text>
                          </Inline>
                        </Column>
                        <Column width="content">
                          <Actions>
                            <Button
                              variant="ghost"
                              icon={<IconBookmark />}
                              size="small"
                            >
                              Save search
                            </Button>
                          </Actions>
                        </Column>
                      </Columns>
                    </Hidden>
                    <Stack space="medium">
                      <Box paddingX={{ mobile: 'small', tablet: 'none' }}>
                        <Columns
                          space="small"
                          alignY={{ mobile: 'top', tablet: 'center' }}
                        >
                          <Column>
                            <Stack space="large">
                              <Hidden above="mobile">
                                <Text size="small">
                                  <TextLink href="#">Filters (1)</TextLink>
                                </Text>
                              </Hidden>
                              <Inline space="xxsmall">
                                <Text
                                  size="small"
                                  maxLines={1}
                                  tone="secondary"
                                >
                                  <strong>15,551</strong> matching candidates
                                </Text>
                              </Inline>
                            </Stack>
                          </Column>
                          <Column width="content">
                            <Inline alignY="center" space="medium">
                              <Hidden below="tablet">
                                <Inline space="xxsmall" alignY="center">
                                  <Checkbox size="small" label="Hide names" />
                                  <TooltipRenderer
                                    tooltip={
                                      <Text>
                                        Help reduce gender and ethnicity bias by
                                        hading candidates' names.
                                      </Text>
                                    }
                                  >
                                    {({ triggerProps }) => (
                                      <Box
                                        display="inlineBlock"
                                        aria-label="Help"
                                        {...triggerProps}
                                      >
                                        <Text size="small" tone="secondary">
                                          <IconHelp />
                                        </Text>
                                      </Box>
                                    )}
                                  </TooltipRenderer>
                                </Inline>
                              </Hidden>
                              <MenuRenderer
                                offsetSpace="small"
                                align="right"
                                trigger={(triggerProps, { open }) => (
                                  <Box
                                    userSelect="none"
                                    cursor="pointer"
                                    {...triggerProps}
                                  >
                                    <Text size="small">
                                      <Hidden below="desktop">
                                        Sorted by{' '}
                                      </Hidden>
                                      <Strong>Relevance</Strong>{' '}
                                      <IconChevron
                                        direction={open ? 'up' : 'down'}
                                        alignY="lowercase"
                                      />
                                    </Text>
                                  </Box>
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
                      </Box>

                      <Stack space="xsmall">
                        {candidates.map(
                          ({
                            name,
                            initial,
                            foreground,
                            background,
                            role1,
                            company1,
                            from1,
                            to1,
                            tenure1,
                            role2,
                            company2,
                            from2,
                            to2,
                            tenure2,
                            updated,
                            salary,
                            location,
                          }) => (
                            <Box
                              cursor="pointer"
                              onClick={() => setDrawerOpen(true)}
                              key={name}
                            >
                              <Card>
                                <Bleed vertical={{ tablet: 'xxsmall' }}>
                                  <Stack space="medium">
                                    <Columns space="xsmall" alignY="center">
                                      <Hidden below="tablet">
                                        <Column width="content">
                                          <Box
                                            display="flex"
                                            alignItems="center"
                                            justifyContent="spaceBetween"
                                          >
                                            <Box
                                              display="flex"
                                              alignItems="center"
                                              justifyContent="center"
                                              borderRadius="full"
                                              overflow="hidden"
                                              style={{
                                                border: '2px solid white',
                                                background: `${background}`,
                                                height: 48,
                                                width: 48,
                                              }}
                                            >
                                              <Text
                                                weight="strong"
                                                size="small"
                                              >
                                                <span
                                                  style={{
                                                    color: `${foreground}`,
                                                  }}
                                                >
                                                  {initial}
                                                </span>
                                              </Text>
                                            </Box>
                                          </Box>
                                        </Column>
                                      </Hidden>
                                      <Column>
                                        <Text size="large" weight="strong">
                                          {name}
                                        </Text>
                                      </Column>
                                      <Hidden above="tablet">
                                        <Column width="content">
                                          <OverflowMenu label="Options">
                                            <MenuItem>Send job</MenuItem>
                                            <MenuItem>Message</MenuItem>
                                            <MenuItem>Access CV</MenuItem>
                                          </OverflowMenu>
                                        </Column>
                                      </Hidden>
                                    </Columns>

                                    <Stack space="small">
                                      <Text maxLines={1}>
                                        {role1} at {company1} ·{' '}
                                        <Secondary>
                                          {from1} - {to1 || 'Now'} ({tenure1})
                                        </Secondary>
                                      </Text>
                                      <Text maxLines={1}>
                                        {role2} at {company2} ·{' '}
                                        <Secondary>
                                          {from2} - {to2 || 'Now'} ({tenure2})
                                        </Secondary>
                                      </Text>
                                    </Stack>

                                    <Stack space="small">
                                      <Text
                                        size="small"
                                        icon={<IconMoney tone="secondary" />}
                                      >
                                        {salary}
                                      </Text>

                                      <Stack space="medium">
                                        <Text
                                          size="small"
                                          icon={
                                            <IconLocation tone="secondary" />
                                          }
                                        >
                                          {location}
                                        </Text>
                                        <Hidden below="desktop">
                                          <Text size="small" tone="secondary">
                                            Updated {updated}
                                          </Text>
                                        </Hidden>
                                      </Stack>
                                    </Stack>
                                    <Columns space="small" alignY="center">
                                      <Hidden below="desktop">
                                        <Column>
                                          <Bleed left="small">
                                            <Inline>
                                              <Button
                                                variant="transparent"
                                                size="small"
                                              >
                                                Send job
                                              </Button>
                                              <Button
                                                variant="transparent"
                                                size="small"
                                              >
                                                Message
                                              </Button>
                                              <Button
                                                variant="transparent"
                                                size="small"
                                              >
                                                Access CV
                                              </Button>
                                            </Inline>
                                          </Bleed>
                                        </Column>
                                      </Hidden>
                                      <Hidden above="tablet">
                                        <Column>
                                          <Text size="small" tone="secondary">
                                            Updated {updated}
                                          </Text>
                                        </Column>
                                      </Hidden>

                                      <Column width="content">
                                        <Inline align="right">
                                          <Button
                                            variant="soft"
                                            size="small"
                                            icon={<IconAdd />}
                                          >
                                            Add to pool
                                          </Button>
                                        </Inline>
                                      </Column>
                                    </Columns>
                                  </Stack>
                                </Bleed>
                              </Card>
                            </Box>
                          ),
                        )}
                      </Stack>
                    </Stack>
                  </Stack>
                  <Box paddingTop="large" />
                  <Pagination
                    page={1}
                    total={10}
                    linkProps={() => ({ href: '#' })}
                    label="Pagination"
                  />
                </Column>
              </Columns>
            </Stack>
          </PageBlock>
        </Box>
      </Page>
    </>
  );
}
