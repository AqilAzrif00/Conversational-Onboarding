// @ts-nocheck — Ported prototype; types deferred while Braid APIs evolve.
/* eslint-disable -- verbatim FY27 prototype port */
import {
  Actions,
  Badge,
  Box,
  Button,
  ButtonIcon,
  Column,
  Columns,
  Divider,
  Heading,
  Hidden,
  IconChevron,
  IconHelp,
  Inline,
  MenuItem,
  MenuItemLink,
  MenuRenderer,
  OverflowMenu,
  Page,
  PageBlock,
  Stack,
  Text,
  TextLink,
  TooltipRenderer,
} from 'braid-design-system';
import { vars } from 'braid-design-system/css';
import { useState } from 'react';

interface TableCell {
  type: 'text' | 'link';
  value: string | string[];
}

interface TableRow {
  status: TableCell;
  job: TableCell;
  adsPosted: TableCell;
  candidates: TableCell;
  adsOverTen: TableCell;
  jobActions: TableCell;
  options: TableCell;
}

interface TableColumn {
  label: string;
  width: string;
  align: 'left' | 'right';
  locationDetails: string;
  tooltip: string;
  value: string;
}

interface Article {
  image: string;
  title: string;
  duration: number;
}

interface Resource {
  image: string;
}

interface EmployerHeaderProps {
  companyName: string;
}

function EmployerHeader({ companyName }: EmployerHeaderProps) {
  return (
    <Box
      background="customDark"
      style={{
        background: '#184da8',
      }}
      paddingY="small"
      paddingX={{ mobile: 'small', desktop: 'large', wide: 'xlarge' }}
    >
      <Columns alignY="center" space={{ desktop: 'small' }}>
        <Column>
          <Inline space="xlarge" alignY="center">
            <Box
              style={{
                marginTop: 5,
              }}
            >
              <svg
                style={{
                  height: 35,
                }}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 170 32"
              >
                <g
                  style={{
                    fill: '#fff',
                  }}
                >
                  <path d="M92.215 21.741c-.929 0-1.769-.228-2.519-.686s-1.334-1.096-1.75-1.913-.627-1.735-.627-2.75v-.435c0-1.05.204-1.995.612-2.836.406-.841.973-1.502 1.7-1.984a4.196 4.196 0 0 1 2.362-.721c1.325 0 2.377.452 3.153 1.357.778.905 1.166 2.142 1.166 3.71v.676h-7.791v.232c0 1.239.355 2.27 1.065 3.094.709.825 1.602 1.237 2.68 1.237.645 0 1.215-.118 1.71-.354.495-.235.944-.612 1.347-1.13l.758.575c-.889 1.286-2.178 1.928-3.866 1.928Zm-.222-10.296c-.909 0-1.674.333-2.297 1-.622.665-1 1.56-1.135 2.684h6.55v-.131c-.033-1.05-.333-1.904-.898-2.563-.565-.66-1.305-.99-2.22-.99ZM99.765 10.618l.04 1.776c.404-.66.908-1.154 1.514-1.484a4.153 4.153 0 0 1 2.019-.494c1.723 0 2.815.706 3.28 2.12a4.09 4.09 0 0 1 1.565-1.57 4.334 4.334 0 0 1 2.16-.55c2.342 0 3.536 1.278 3.583 3.835v7.288h-1.211v-7.197c-.007-.976-.218-1.699-.631-2.17-.414-.47-1.089-.707-2.024-.707-.869.014-1.602.295-2.2.843s-.932 1.216-1 2.004v7.227h-1.21v-7.288c-.007-.935-.228-1.633-.662-2.094-.434-.461-1.102-.692-2.004-.692-.76 0-1.413.218-1.958.651-.545.434-.949 1.079-1.21 1.933v7.49h-1.212V10.618h1.16ZM125.765 16.189c0 1.703-.377 3.054-1.13 4.053-.754 1-1.764 1.5-3.029 1.5-1.494 0-2.637-.526-3.431-1.576v5.572h-1.201v-15.12h1.12l.06 1.544c.787-1.164 1.928-1.746 3.422-1.746 1.306 0 2.33.494 3.073 1.483.745.99 1.116 2.362 1.116 4.119v.171Zm-1.211-.212c0-1.393-.286-2.493-.858-3.3-.572-.808-1.37-1.212-2.392-1.212-.74 0-1.376.179-1.908.535-.532.357-.939.875-1.221 1.555v5.239c.289.626.703 1.103 1.241 1.433.538.33 1.175.495 1.908.495 1.016 0 1.808-.406 2.377-1.217.569-.81.853-1.986.853-3.528ZM129.792 21.54h-1.211V6.034h1.211V21.54ZM132.406 15.916c0-1.05.204-1.995.612-2.836.406-.84.981-1.495 1.725-1.963.743-.468 1.586-.701 2.528-.701 1.454 0 2.631.51 3.533 1.529.902 1.02 1.352 2.37 1.352 4.052v.253c0 1.057-.203 2.007-.61 2.852s-.98 1.495-1.72 1.953-1.586.686-2.534.686c-1.447 0-2.623-.51-3.528-1.53-.905-1.019-1.358-2.37-1.358-4.052v-.243Zm1.211.334c0 1.306.34 2.377 1.015 3.215.677.838 1.562 1.257 2.66 1.257 1.09 0 1.973-.42 2.65-1.257.675-.838 1.013-1.943 1.013-3.316v-.232c0-.835-.154-1.599-.464-2.292s-.743-1.23-1.302-1.61c-.558-.38-1.198-.57-1.918-.57-1.077 0-1.955.423-2.634 1.267-.68.845-1.02 1.95-1.02 3.315v.223ZM147.96 19.803l3.19-9.185h1.302l-4.663 12.778-.242.566c-.6 1.325-1.525 1.988-2.777 1.988-.289 0-.598-.048-.927-.141l-.011-1 .626.061c.592 0 1.071-.146 1.438-.44.367-.292.678-.795.934-1.508l.535-1.474-4.118-10.83h1.322l3.391 9.185ZM158.417 21.741c-.929 0-1.769-.228-2.519-.686s-1.334-1.096-1.75-1.913-.627-1.735-.627-2.75v-.435c0-1.05.205-1.995.612-2.836.406-.841.973-1.502 1.7-1.984a4.196 4.196 0 0 1 2.362-.721c1.326 0 2.377.452 3.154 1.357.777.905 1.166 2.142 1.166 3.71v.676h-7.792v.232c0 1.239.355 2.27 1.065 3.094.71.825 1.603 1.237 2.68 1.237.645 0 1.216-.118 1.71-.354.495-.235.944-.612 1.347-1.13l.758.575c-.888 1.286-2.178 1.928-3.866 1.928Zm-.222-10.296c-.909 0-1.674.333-2.297 1-.622.665-1 1.56-1.135 2.684h6.55v-.131c-.033-1.05-.333-1.904-.898-2.563-.564-.66-1.305-.99-2.22-.99ZM169.914 11.647a4.533 4.533 0 0 0-.817-.07c-.754 0-1.392.21-1.913.63-.522.42-.893 1.031-1.116 1.832v7.5h-1.2V10.618h1.18l.02 1.736c.64-1.292 1.666-1.938 3.08-1.938.335 0 .601.043.796.13l-.03 1.101ZM41.426 21.702c-1.82 0-3.463-.2-4.928-1.666l1.887-1.886c.956.953 2.199 1.086 3.086 1.086 1 0 2.042-.332 2.042-1.197 0-.578-.31-.978-1.22-1.067l-1.82-.177c-2.088-.2-3.375-1.11-3.375-3.242 0-2.397 2.108-3.685 4.462-3.685 1.798 0 3.308.311 4.418 1.354l-1.776 1.798c-.666-.599-1.688-.776-2.687-.776-1.153 0-1.642.533-1.642 1.11 0 .422.178.91 1.199 1l1.821.177c2.285.222 3.442 1.443 3.442 3.396 0 2.553-2.177 3.775-4.909 3.775ZM50.24 16.684c0 1.488.911 2.575 2.532 2.575 1.264 0 1.886-.355 2.619-1.087l1.754 1.709c-1.177 1.177-2.309 1.821-4.396 1.821-2.73 0-5.35-1.243-5.35-5.928 0-3.775 2.043-5.906 5.04-5.906 3.218 0 5.039 2.355 5.039 5.53v1.286H50.24Zm4.13-3.22c-.312-.687-.956-1.198-1.932-1.198-.977 0-1.62.511-1.931 1.198-.178.423-.243.734-.266 1.245h4.396c-.023-.511-.09-.822-.266-1.245ZM61.629 16.684c0 1.488.911 2.575 2.53 2.575 1.266 0 1.888-.355 2.621-1.087l1.753 1.709c-1.176 1.177-2.309 1.821-4.395 1.821-2.731 0-5.35-1.243-5.35-5.928 0-3.775 2.042-5.906 5.04-5.906 3.218 0 5.04 2.355 5.04 5.53v1.286h-7.239Zm4.13-3.22c-.311-.687-.956-1.198-1.931-1.198-.978 0-1.622.511-1.933 1.198-.178.423-.244.734-.266 1.245h4.396c-.022-.511-.09-.822-.266-1.245ZM77.702 21.57l-2.84-4.82-1.224 1.379v3.44h-2.885V5.762h2.885v8.97l3.842-4.73h3.487l-4.13 4.663 4.44 6.906h-3.575Z" />
                  <path d="M0 16C0 7.163 7.164 0 16 0c8.839 0 16.001 7.163 16.001 16S24.84 32 16 32C7.164 32 0 24.837 0 16Zm16.38-9.897a.998.998 0 1 0 1.999 0 1 1 0 1 0-2 0Zm3.11 3.361a1.103 1.103 0 1 0 2.205-.001 1.103 1.103 0 0 0-2.205.001Zm-3.11 0a1 1 0 1 0 1.998.002 1 1 0 0 0-1.999-.002Zm6.422 3.373a1.237 1.237 0 1 0 2.476 0 1.237 1.237 0 1 0-2.476 0Zm-3.312-.01a1.102 1.102 0 1 0 2.204-.002 1.102 1.102 0 0 0-2.204.002Zm-3.11 0a1 1 0 1 0 1.999 0 1 1 0 0 0-2 0Zm-2.974 0a.875.875 0 1 0 1.75 0 .875.875 0 0 0-1.75 0Zm-2.478 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm-2.363 0a.625.625 0 1 0 1.25.001.625.625 0 0 0-1.25-.001Zm-2 0a.5.5 0 1 0 1-.001.5.5 0 0 0-1 0Zm-1.892 0a.375.375 0 1 0 .749 0 .375.375 0 0 0-.75 0Zm-1.6 0a.25.25 0 1 0 .5 0 .25.25 0 0 0-.5 0Zm19.729 3.371c0 .685.553 1.238 1.239 1.238a1.238 1.238 0 1 0-1.239-1.238Zm-3.312-.01a1.103 1.103 0 1 0 2.206 0 1.103 1.103 0 0 0-2.206 0Zm-3.11 0a.999.999 0 1 0 1.999 0 .999.999 0 1 0-2 0Zm-2.974 0a.875.875 0 1 0 1.75.001.875.875 0 0 0-1.75-.001Zm-2.478 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm-2.363 0a.625.625 0 1 0 1.25.002.625.625 0 0 0-1.25-.002Zm-2 0a.5.5 0 1 0 1.001-.002.5.5 0 0 0-1 .002Zm-1.892 0c0 .208.167.374.375.374a.374.374 0 1 0 0-.749.374.374 0 0 0-.375.375Zm-1.6 0a.25.25 0 1 0 .5 0 .25.25 0 1 0-.5 0Zm23.125.033a1.356 1.356 0 1 0 2.713 0 1.356 1.356 0 0 0-2.713 0Zm-3.396 3.339a1.238 1.238 0 1 0 2.475.002 1.238 1.238 0 0 0-2.475-.002Zm-3.312-.01a1.103 1.103 0 1 0 2.205 0 1.103 1.103 0 0 0-2.205 0Zm-3.11 0a1 1 0 1 0 1.998-.001 1 1 0 0 0-1.999.002Zm-2.974 0c0 .485.392.875.876.875s.875-.39.875-.874a.875.875 0 1 0-1.75 0Zm-2.478 0a.75.75 0 1 0 1.499.001.75.75 0 0 0-1.499 0Zm-2.363 0a.624.624 0 1 0 1.249 0 .624.624 0 0 0-1.249 0Zm-2 0a.501.501 0 1 0 1.003 0 .501.501 0 0 0-1.002 0Zm-1.892 0a.375.375 0 1 0 .75 0 .375.375 0 0 0-.75 0Zm-1.6 0a.25.25 0 1 0 .5-.003.25.25 0 0 0-.5.004Zm16.417 3.363a1.102 1.102 0 1 0 2.205 0 1.102 1.102 0 0 0-2.205 0Zm-3.11 0a.998.998 0 1 0 1.999 0 1 1 0 1 0-2 0Zm0 3.36a1 1 0 1 0 1.998.005 1 1 0 0 0-1.999-.004Z" />
                </g>
              </svg>
            </Box>
            <Hidden below="desktop">
              <Inline space="large" alignY="center">
                <Text>Home</Text>
                <Text>Jobs</Text>
                <Text>Products</Text>
                <Text>Hiring Advice</Text>
                <Text>Market Insights</Text>
              </Inline>
            </Hidden>
          </Inline>
        </Column>
        <Column width="content">
          <Inline space="medium">
            <MenuRenderer
              align="right"
              offsetSpace="small"
              trigger={(triggerProps, { open }) => (
                <Box userSelect="none" cursor="pointer" {...triggerProps}>
                  <Text>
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
    </Box>
  );
}

function FooterText({ children }: { children: React.ReactNode }) {
  return (
    <Inline space="small">
      <Text>{children}</Text>
      <Hidden below="tablet" />
    </Inline>
  );
}

function EmployerFooter() {
  return (
    <Box background="neutralLight" paddingX="large" paddingY="large">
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
        <Text>© SEEK 2024 All rights reserved</Text>
      </Stack>
    </Box>
  );
}

export function Page7() {
  const [data] = useState<TableRow[]>([
    {
      status: { type: 'text', value: '27 days left' },
      job: { type: 'link', value: 'Test job' },
      adsPosted: { type: 'text', value: '-' },
      candidates: { type: 'link', value: 'Find candidates' },
      adsOverTen: { type: 'text', value: 'Available soon' },
      jobActions: { type: 'link', value: 'See applicants' },
      options: {
        type: 'link',
        value: ['Edit', 'Copy', 'View job ad', 'Refresh'],
      },
    },
    {
      status: { type: 'text', value: 'Expired' },
      job: { type: 'link', value: 'Food scientist' },
      adsPosted: { type: 'text', value: '-' },
      candidates: { type: 'text', value: '-' },
      adsOverTen: { type: 'text', value: 'Available soon' },
      jobActions: { type: 'link', value: 'Copy' },
      options: { type: 'link', value: ['View job ad'] },
    },
    {
      status: { type: 'text', value: 'Expired' },
      job: { type: 'link', value: 'Product Manager' },
      adsPosted: { type: 'link', value: '1' },
      candidates: { type: 'text', value: '-' },
      adsOverTen: { type: 'text', value: 'Available soon' },
      jobActions: { type: 'link', value: 'Copy' },
      options: { type: 'link', value: ['View job ad'] },
    },
    {
      status: { type: 'text', value: 'Expired' },
      job: { type: 'link', value: 'Test' },
      adsPosted: { type: 'text', value: '-' },
      candidates: { type: 'text', value: '-' },
      adsOverTen: { type: 'text', value: 'Available soon' },
      jobActions: { type: 'link', value: 'Copy' },
      options: { type: 'link', value: ['View job ad'] },
    },
    {
      status: { type: 'text', value: 'Expired' },
      job: { type: 'link', value: 'Do not apply test job' },
      adsPosted: { type: 'text', value: '-' },
      candidates: { type: 'text', value: '-' },
      adsOverTen: { type: 'text', value: 'Available soon' },
      jobActions: { type: 'link', value: 'Copy' },
      options: { type: 'link', value: ['View job ad'] },
    },
  ]);

  const [columns] = useState<TableColumn[]>([
    {
      label: 'Status',
      width: '20%',
      align: 'left',
      locationDetails: 'Melbourne VIC 3000',
      tooltip: 'false',
      value: '',
    },
    {
      label: 'Job',
      width: '20%',
      align: 'left',
      locationDetails: 'Hong Kong Island HK',
      tooltip: 'false',
      value: '',
    },
    {
      label: 'Candidates',
      width: '20%',
      align: 'left',
      locationDetails: 'Melbourne VIC 3000',
      tooltip: 'false',
      value: '',
    },
    {
      label: 'Talent Search',
      width: '20%',
      align: 'left',
      locationDetails: 'Toowoomba QLD 4350',
      tooltip: 'false',
      value: '',
    },
    {
      label: 'Performance',
      width: '20%',
      align: 'left',
      locationDetails: 'Tarneit VIC 3029',
      tooltip: 'false',
      value: '',
    },
    {
      label: 'Job actions',
      width: '20%',
      align: 'right',
      locationDetails: '',
      tooltip: 'false',
      value: '',
    },
    {
      label: '',
      width: '10%',
      align: 'right',
      locationDetails: '',
      tooltip: 'false',
      value: '',
    },
  ]);

  const [articles] = useState<Article[]>([
    {
      image:
        'https://media.graphassets.com/resize=fit:clip,width:940,height:485/Nmjk21aiTiAU2HqcBkR0',
      title: 'Cut through the clutter: How to manage too many applications',
      duration: 3,
    },
    {
      image:
        'https://media.graphassets.com/resize=fit:clip,width:940,height:485/Hxxtve9RSB6OWlqraizZ',
      title: 'How to write a great job ad (with examples)',
      duration: 6,
    },
    {
      image:
        'https://media.graphassets.com/resize=fit:clip,width:940,height:485/AAFCO1dZRgiUOmbfekrA',
      title: '5 simple things to include in your job ad to boost applications',
      duration: 5,
    },
  ]);

  const [resources] = useState<Resource[]>([
    {
      image: 'https://tpc.googlesyndication.com/simgad/8403134217743826357',
    },
    {
      image: 'https://tpc.googlesyndication.com/simgad/3932077590699031369',
    },
  ]);

  return (
    <Page footer={<EmployerFooter />}>
      <EmployerHeader companyName="HirerName" />

      <Stack space="large">
        <Box background="surface">
          <PageBlock>
            <Box padding="large" background="surface">
              <Stack space="medium">
                <Heading level="3">Hi George</Heading>
                <Columns space="gutter" collapseBelow="tablet">
                  <Column>
                    <Text>
                      Proactively connect with relevant candidates using Premium
                      Talent Search or create a job ad and allow candidates to
                      come to you.
                    </Text>
                  </Column>
                  <Column width="content">
                    <Actions>
                      <Button tone="brandAccent">
                        Visit Premium Talent Search
                      </Button>
                      <Button variant="ghost">Create a job</Button>
                    </Actions>
                  </Column>
                </Columns>
              </Stack>
            </Box>
          </PageBlock>
        </Box>

        <PageBlock>
          <Stack space={{ mobile: 'xlarge', desktop: 'xlarge' }}>
            <Stack space="medium">
              <Heading level="2">
                Save time by copying your previous ads
              </Heading>
              <Stack space="medium">
                <Hidden below="tablet">
                  <Box
                    component="table"
                    width="full"
                    cellSpacing={0}
                    cellPadding={0}
                    border={0}
                    background="surface"
                    overflow="hidden"
                  >
                    <colgroup>
                      {columns.map(({ width }, index) => (
                        <col width={width} key={index} />
                      ))}
                    </colgroup>

                    <Box component="thead">
                      <tr>
                        {columns.map((c, index) => (
                          <Box
                            key={`${c.label}-${index}`}
                            component="th"
                            paddingY="small"
                            paddingX="medium"
                            style={{
                              borderBottomWidth: vars.borderWidth.large,
                              borderStyle: 'solid',
                              borderColor: `${vars.backgroundColor.neutralSoft}`,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            <Text size="small" align={c.align} weight="medium">
                              {c.label}{' '}
                              {c.tooltip === 'true' ? (
                                <TooltipRenderer
                                  tooltip={<Text>{c.value}</Text>}
                                >
                                  {({ triggerProps }) => (
                                    <Box component="span" {...triggerProps}>
                                      <IconHelp title="Help" />
                                    </Box>
                                  )}
                                </TooltipRenderer>
                              ) : null}
                            </Text>
                          </Box>
                        ))}
                      </tr>
                    </Box>

                    <tbody>
                      {data.map((row, rowNumber) => (
                        <tr key={rowNumber}>
                          {Object.entries(row).map(
                            ([label, cell], colNumber) => (
                              <Box
                                key={`${label}-${colNumber}`}
                                component="td"
                                paddingY="medium"
                                paddingX="medium"
                                style={{
                                  borderBottomWidth: vars.borderWidth.large,
                                  borderStyle: 'solid',
                                  borderColor: `${vars.backgroundColor.neutralSoft}`,
                                  verticalAlign: 'middle',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                <Stack space="small">
                                  {colNumber === 0 ? (
                                    <Badge
                                      tone={
                                        cell.value === 'Expired'
                                          ? 'neutral'
                                          : 'info'
                                      }
                                    >
                                      {cell.value}
                                    </Badge>
                                  ) : colNumber === 5 ? (
                                    <Button variant="ghost">
                                      {cell.value}
                                    </Button>
                                  ) : colNumber === 6 ? (
                                    <OverflowMenu label="Options">
                                      {(cell.value as string[]).map(
                                        (option) => (
                                          <MenuItem key={option}>
                                            {option}
                                          </MenuItem>
                                        ),
                                      )}
                                    </OverflowMenu>
                                  ) : (
                                    <Text align={columns[colNumber].align}>
                                      {cell.type === 'link' ? (
                                        <TextLink weight="weak">
                                          {cell.value}
                                        </TextLink>
                                      ) : (
                                        cell.value
                                      )}
                                    </Text>
                                  )}

                                  {colNumber === 1 ? (
                                    <Text align={columns[colNumber].align}>
                                      {columns[rowNumber].locationDetails}
                                    </Text>
                                  ) : null}
                                </Stack>
                              </Box>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </Box>
                </Hidden>

                <Hidden above="mobile">
                  <Stack space="large">
                    {data.map((row, i) => (
                      <Box
                        key={i}
                        padding="medium"
                        boxShadow="borderNeutralLight"
                        borderRadius="large"
                      >
                        <Stack space="large">
                          <Stack space="medium">
                            <Columns space="gutter">
                              <Column>
                                <Badge
                                  tone={
                                    row.status.value === 'Expired'
                                      ? 'neutral'
                                      : 'info'
                                  }
                                >
                                  {row.status.value}
                                </Badge>
                              </Column>
                              <Column width="content">
                                <OverflowMenu label="Options">
                                  <MenuItem>{row.jobActions.value}</MenuItem>
                                </OverflowMenu>
                              </Column>
                            </Columns>

                            <Stack space="small">
                              <Text>
                                <TextLink href="#" weight="weak">
                                  <strong>{row.job.value}</strong>
                                </TextLink>
                              </Text>
                              <Text>Melbourne</Text>
                            </Stack>
                          </Stack>

                          <Stack space="small">
                            <Text weight="medium">Candidates</Text>
                            <Text>
                              <TextLink href="#" weight="weak">
                                {row.adsPosted.value}
                              </TextLink>
                            </Text>
                          </Stack>

                          <Stack space="small">
                            <Text weight="medium">Candidates</Text>
                            <Text>
                              <TextLink href="#" weight="weak">
                                Find candidates
                              </TextLink>
                            </Text>
                          </Stack>

                          <Stack space="small">
                            <Text weight="medium">Performance</Text>
                            <Inline space="xsmall" alignY="center">
                              <Text tone="secondary">Available soon</Text>
                              <ButtonIcon
                                variant="transparent"
                                icon={<IconHelp />}
                                label="It is too early to see how your ad is doing. Ad performance will be available in a couple of days."
                                id="buttonicon-transparent"
                              />
                            </Inline>
                          </Stack>

                          <Button variant="ghost">
                            {row.jobActions.value}
                          </Button>
                        </Stack>
                      </Box>
                    ))}
                  </Stack>
                </Hidden>

                <Text align={{ mobile: 'center', tablet: 'right' }}>
                  <TextLink href="#">View all job ads</TextLink>
                </Text>
              </Stack>
            </Stack>

            <Stack space="xlarge">
              <Columns
                space={{ mobile: 'medium', tablet: 'large' }}
                collapseBelow="tablet"
              >
                <Column>
                  <Box
                    height="full"
                    background="brand"
                    padding="large"
                    borderRadius="large"
                  >
                    <Columns
                      space={{ tablet: 'large', mobile: 'medium' }}
                      collapseBelow="desktop"
                      alignY="center"
                    >
                      <Column width="content">
                        <Box
                          align="center"
                          style={{
                            height: 120,
                            width: 120,
                          }}
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                        >
                          <svg className="_1t6mb8m0" viewBox="0 0 120 120">
                            <g fill="none" fillRule="evenodd">
                              <path d="M0 0h120v120H0z" />
                              <path
                                fill="#5D83C2"
                                d="M111.608 38.614c-5.53-3.637-14.443-5.168-25.118-4.528-9.908-13.556-27.546-19.611-43.014-13.644-15.47 5.968-23.808 22.045-21.152 38.397-8.161 6.625-13.48 13.647-14.84 19.941-.525 2.437 2.264 4.401 4.211 2.948 4.3-3.21 9.442-6.516 15.257-9.799.15-.084.31-.168.461-.253 3.025 16.138 11.363 29.378 26.528 31.743 16.052 2.505 30.843-7.38 35.662-25.456l4.22-2.938c1.684-1.172 2.403-3.241 1.788-5.147-1.517-4.702-4.28-13.37-5.316-17.269l-.122.211a35.166 35.166 0 00-1.715-5.225c1.405-.352 2.795-.686 4.16-.996 6.567-1.495 12.665-2.524 18.086-3.065 2.455-.245 3.046-3.513.904-4.921"
                              />
                              <path
                                fill="#0D3880"
                                fillRule="nonzero"
                                d="M77.813 89.244a.999.999 0 01.446 1.341 9.651 9.651 0 01-1.227 1.867c-.807.967-1.618 1.616-2.19 1.96a1.002 1.002 0 01-1.126-1.65l.21-.14c.094-.064.225-.16.382-.285a8.28 8.28 0 001.188-1.166 7.7 7.7 0 00.975-1.48 1 1 0 011.342-.447zm1.831-27.056c.966 0 1.75.783 1.75 1.748a1.75 1.75 0 01-3.5 0c0-.965.783-1.748 1.75-1.748zM43.994 19c8.256-.042 20.203 8 23.633 16.858a1 1 0 11-1.865.722c-3.121-8.059-14.27-15.579-21.7-15.58l.065-.068c-2.297 2.32-3.556 10.29-1.7 16.52a.999.999 0 11-1.916.57c-2.05-6.875-.67-15.604 2.195-18.497a.995.995 0 01.657-.295.987.987 0 01.632-.23z"
                              />
                              <path
                                fill="#5D83C2"
                                d="M44.39 18.361c-1.687.97-1.475-7.535 1.473-7.535 2.95 0 .984 6.123-1.474 7.535m-2.467.463c1.787-.215-.988-4.833-3.598-3.516-2.61 1.315.994 3.83 3.598 3.516"
                              />
                              <path
                                fill="#FFF"
                                fillRule="nonzero"
                                d="M79.644 41.672c12.305 0 22.283 9.968 22.283 22.264 0 12.295-9.978 22.264-22.283 22.264-3.404 0-6.63-.763-9.515-2.127l-4.43 8.488 1.911.559a4.006 4.006 0 012.776 4.769l-.053.2a4.008 4.008 0 01-4.77 2.772l-.2-.052-.226-.067.027.11c.123.568.124 1.17-.019 1.768l-.052.2a4.01 4.01 0 01-4.571 2.816l-.183-.039.029.116c.123.568.124 1.17-.018 1.77l-.053.199a4.007 4.007 0 01-4.76 2.776l-.535-.15-.692-.212c-.199-.062-.408-.13-.624-.2a46.362 46.362 0 01-3.683-1.382.999.999 0 11.787-1.838c1.135.485 2.334.929 3.522 1.32l.598.192.977.294a2.004 2.004 0 001.269-3.801l-.143-.047c-1.24-.362-.753-2.175.443-1.949l.117.029 3.11.907a2.007 2.007 0 001.268-3.803l-.142-.047c-1.24-.362-.753-2.175.443-1.948l.128.031 3.543 1.035a2.01 2.01 0 002.443-1.22l.047-.142a2.005 2.005 0 00-1.221-2.44l-.142-.048-15.77-4.601c-.89-.26-.963-1.465-.169-1.854l.114-.048 8.742-3.117a1.001 1.001 0 01.779 1.839l-.108.045-5.833 2.079 8.937 2.608 4.619-8.852c-6.484-3.81-10.867-10.806-10.998-18.834l-.003-.368c0-12.296 9.978-22.264 22.284-22.264zm0 2c-11.202 0-20.284 9.073-20.284 20.264 0 11.19 9.082 20.264 20.284 20.264 11.201 0 20.283-9.074 20.283-20.264s-9.082-20.264-20.283-20.264z"
                              />
                            </g>
                          </svg>
                        </Box>
                      </Column>
                      <Column>
                        <Stack space="medium">
                          <Heading level="3" weight="weak">
                            Premium Talent Search
                          </Heading>
                          <Text>
                            Access over 44 million candidate profiles. Our
                            powerful search enables you to find and connect with
                            approachable and relevant candidates.
                          </Text>
                          <Actions>
                            <Button>Visit Talent Search</Button>
                          </Actions>
                        </Stack>
                      </Column>
                    </Columns>
                  </Box>
                </Column>
                <Column>
                  <Box
                    height="full"
                    padding="large"
                    borderRadius="large"
                    style={{
                      background: '#DFE9F8',
                    }}
                  >
                    <Columns
                      space="large"
                      collapseBelow="desktop"
                      alignY="center"
                    >
                      <Column width="content">
                        <Box
                          align="center"
                          style={{
                            height: 120,
                            width: 120,
                          }}
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="120"
                            height="120"
                            viewBox="0 0 120 120"
                          >
                            <g fill="none" fillRule="evenodd">
                              <path d="M0 0H120V120H0z" />
                              <g>
                                <path
                                  fill="#FFF"
                                  d="M59.524 17.238c-.9 2.576-3.718 3.935-6.295 3.035-2.576-.901-3.935-3.72-3.035-6.296.901-2.576 3.719-3.934 6.295-3.034 2.577.9 3.935 3.718 3.035 6.295zM65.222 4.83C62.857 1.217 57.566-.632 53.464.721L30 8.466c-4.102 1.354-8.624 5.797-10.048 9.875L.85 72.999c-1.424 4.077.746 8.579 4.823 10.003l45.69 15.966c4.077 1.426 8.578-.745 10.003-4.822l19.1-54.658c1.425-4.078.655-10.37-1.71-13.984L65.221 4.83z"
                                  transform="translate(8 10)"
                                />
                                <path
                                  fill="#D8E3F2"
                                  fillRule="nonzero"
                                  d="M21.177 64.039c.17-.484.673-.756 1.162-.647l.112.033 27.98 9.777c.521.182.796.753.614 1.274-.169.484-.673.756-1.161.646l-.113-.032-27.98-9.777c-.521-.183-.796-.753-.614-1.274zM18.473 71.779c.169-.484.673-.756 1.161-.646l.113.032 27.98 9.778c.52.182.796.753.614 1.274-.17.484-.673.756-1.162.646l-.112-.032-27.98-9.778c-.522-.182-.797-.753-.614-1.274z"
                                  transform="translate(8 10)"
                                />
                                <path
                                  fill="#0D3880"
                                  fillRule="nonzero"
                                  d="M38.899 38.244c1.248-3.571 5.155-5.455 8.725-4.206 3.57 1.248 5.454 5.154 4.206 8.725-.182.521-.752.796-1.273.614-.522-.182-.797-.752-.615-1.274.883-2.528-.45-5.293-2.978-6.177-2.527-.884-5.293.45-6.177 2.978-.517 1.48-.122 2.65 1.284 4.262l.283.317c.1.108.205.222.32.341l.944.964.496.502.531.497c3.416 3.24 4.364 5.05 3.326 8.018-1.247 3.571-5.153 5.454-8.724 4.207-3.571-1.249-5.455-5.155-4.206-8.725.182-.522.752-.797 1.274-.614.521.182.796.752.614 1.274-.884 2.527.45 5.293 2.978 6.177 2.528.883 5.293-.45 6.176-2.978.724-2.07-.038-3.345-3.36-6.42l-1.11-1.12-.394-.408c-.244-.258-.457-.49-.656-.717-1.831-2.1-2.46-3.96-1.664-6.237z"
                                  transform="translate(8 10)"
                                />
                                <path
                                  fill="#0D3880"
                                  fillRule="nonzero"
                                  d="M47.575 31.148c.182-.522.752-.797 1.274-.615.484.17.756.673.646 1.162l-.032.112-1.224 3.505c-.183.52-.753.796-1.274.614-.484-.17-.756-.673-.647-1.162l.032-.112 1.225-3.504zM38.497 57.124c.182-.521.753-.796 1.274-.614.484.17.756.673.646 1.161l-.032.113-.982 2.813c-.182.521-.753.796-1.274.614-.484-.169-.756-.673-.646-1.161l.032-.113.982-2.813z"
                                  transform="translate(8 10)"
                                />
                              </g>
                            </g>
                          </svg>
                        </Box>
                      </Column>
                      <Column>
                        <Stack space="medium">
                          <Heading level="3">Pay upfront and save!</Heading>
                          <Text>
                            Pay upfront and secure a discount on your ads.
                          </Text>
                          <Actions>
                            <Button>View discounts</Button>
                          </Actions>
                        </Stack>
                      </Column>
                    </Columns>
                  </Box>
                </Column>
              </Columns>

              <Box
                marginTop={{ mobile: 'none', tablet: 'small' }}
                height="full"
                padding="large"
                borderRadius="large"
                style={{
                  background: '#DFE9F8',
                }}
              >
                <Columns
                  space={{
                    mobile: 'small',
                    tablet: 'xlarge',
                    desktop: 'xlarge',
                  }}
                  collapseBelow="tablet"
                  alignY="center"
                >
                  <Column width="content">
                    <Box
                      align="center"
                      style={{
                        width: 140,
                        height: 123,
                      }}
                      display="flex"
                      alignItems="center"
                      justifyContent="center"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 140 123"
                      >
                        <path
                          d="M19.935 9.477v15.009H4.933c0-8.29 6.717-15.009 15.002-15.009Z"
                          fill="#f470bd"
                          fillRule="evenodd"
                        />
                        <path
                          d="M139.998 88.01c0-8.285-6.717-15-15.003-15s-15.002 6.715-15.002 15c0 8.283 6.716 14.998 15.002 14.998s15.003-6.714 15.003-14.998Z"
                          fill="#e60278"
                          fillRule="evenodd"
                        />
                        <path
                          d="M129.996 88.01a4.988 4.988 0 0 0-1.465-3.536 5.003 5.003 0 0 0-8.155 1.623 5.003 5.003 0 0 0 3.645 6.817 5 5 0 0 0 5.975-4.904Z"
                          fill="#fff"
                          fillRule="evenodd"
                        />
                        <path
                          d="M45.708 27.335h33.599c5.199 0 9.42 4.221 9.42 9.42V83.93c0 5.199-4.221 9.42-9.42 9.42h-33.6c-5.198 0-9.418-4.22-9.418-9.418V36.754c0-5.198 4.22-9.419 9.419-9.419Z"
                          fill="#4166a4"
                        />
                        <path
                          d="M79.308 31.372H45.709a5.383 5.383 0 0 0-5.383 5.382V83.93a5.382 5.382 0 0 0 5.382 5.382h33.6a5.383 5.383 0 0 0 5.382-5.382V36.754a5.383 5.383 0 0 0-5.382-5.382Z"
                          fill="#fff"
                        />
                        <path
                          d="m51.08 64.134-3.303 3.377-1.37-1.42a1.06 1.06 0 0 0-1.524 1.47l2.126 2.204c.2.206.473.323.76.324h.002c.285 0 .558-.115.757-.319l4.064-4.156a1.06 1.06 0 0 0-1.513-1.48h.001Z"
                          fill="#ee399e"
                        />
                        <path
                          d="m71.142 65.508-1.715-.249-.767-1.554a.47.47 0 0 0-.844 0l-.767 1.554-1.715.25a.47.47 0 0 0-.261.802l1.24 1.21-.292 1.708a.47.47 0 0 0 .683.497l1.534-.807 1.534.807a.471.471 0 0 0 .683-.497l-.293-1.708 1.241-1.21a.472.472 0 0 0-.261-.803Z"
                          fill="#fdc221"
                        />
                        <path
                          d="M85.622 84.527c-.312 0-.609-.123-.83-.342l-3.18-3.179 1.66-1.659 2.348 2.348L90.314 77l1.66 1.66-5.527 5.525c-.22.22-.519.344-.83.342h.005Z"
                          fill="#fff"
                        />
                      </svg>
                    </Box>
                  </Column>
                  <Column>
                    <Stack space="medium">
                      <Heading level="3">
                        New Offer: Access your free reference check
                      </Heading>
                      <Text>
                        Request references and receive feedback in as little as
                        24 hours with SEEK Pass reference checks.
                      </Text>
                      <Actions>
                        <Button>Access now</Button>
                      </Actions>
                    </Stack>
                  </Column>
                </Columns>
              </Box>
            </Stack>

            <Stack space="medium">
              <Box paddingTop={{ mobile: 'none', tablet: 'xxsmall' }} />
              <Heading level="3">Hiring Advice</Heading>
              <Columns
                space={{ mobile: 'medium', tablet: 'large' }}
                collapseBelow="tablet"
              >
                {articles.map((article) => (
                  <Column key={article.title}>
                    <Box
                      boxShadow="borderNeutralLight"
                      borderRadius="large"
                      display="flex"
                      flexDirection="column"
                      height="full"
                      justifyContent="spaceBetween"
                      position="relative"
                      transition="fast"
                      cursor="pointer"
                      overflow="hidden"
                    >
                      <img
                        src={article.image}
                        alt=""
                        style={{
                          height: 'auto',
                          maxHeight: '100%',
                          maxWidth: '100%',
                        }}
                      />

                      <Box paddingX="large" paddingTop="large">
                        <Heading maxLines={3}>{article.title}</Heading>
                      </Box>

                      <Box
                        paddingX="large"
                        paddingTop="xlarge"
                        paddingBottom="large"
                      >
                        <Stack space="medium">
                          <Text tone="secondary">
                            {article.duration} min read
                          </Text>
                        </Stack>
                      </Box>
                    </Box>
                  </Column>
                ))}
              </Columns>
            </Stack>

            <Stack space="medium">
              <Box paddingTop={{ mobile: 'none', tablet: 'xxsmall' }} />
              <Heading level="3">Resources and partners</Heading>
              <Columns space="medium" collapseBelow="tablet">
                {resources.map((resource) => (
                  <Column key={resource.image}>
                    <Box
                      borderRadius="large"
                      overflow="hidden"
                      display="flex"
                      flexDirection="column"
                      height="full"
                      justifyContent="spaceBetween"
                      cursor="pointer"
                    >
                      <img
                        src={resource.image}
                        alt=""
                        style={{
                          height: 'auto',
                          maxHeight: '100%',
                          maxWidth: '100%',
                        }}
                      />
                    </Box>
                  </Column>
                ))}
              </Columns>
            </Stack>
          </Stack>
        </PageBlock>
      </Stack>
    </Page>
  );
}
