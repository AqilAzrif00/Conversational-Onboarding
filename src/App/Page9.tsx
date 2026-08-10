// @ts-nocheck — Ported prototype; types deferred while Braid APIs evolve.
/* eslint-disable -- verbatim FY27 prototype port */
import {
  Actions,
  Badge,
  Box,
  Button,
  ButtonIcon,
  Card,
  Checkbox,
  Column,
  Columns,
  Divider,
  Drawer,
  Heading,
  Hidden,
  IconChevron,
  IconHelp,
  IconNewWindow,
  Inline,
  MenuItem,
  MenuItemLink,
  MenuRenderer,
  Page,
  PageBlock,
  Secondary,
  Stack,
  Strong,
  Tab,
  TabPanel,
  TabPanels,
  Tabs,
  TabsProvider,
  Text,
  TextDropdown,
  TextField,
  TextLink,
  TextLinkButton,
  TooltipRenderer,
} from 'braid-design-system';
import { vars } from 'braid-design-system/css';
import { useMemo, useState } from 'react';

interface EmployerHeaderProps {
  companyName: string;
}

function EmployerHeader({ companyName }: EmployerHeaderProps) {
  return (
    <Box
      background="customDark"
      style={{ background: '#184DA8' }}
      paddingY="small"
    >
      <PageBlock>
        <Columns alignY="center" space={{ desktop: 'small' }}>
          <Column>
            <Inline space="none" alignY="center">
              <Box>
                <svg
                  style={{
                    display: 'block',
                    height: '37px',
                  }}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 170.079 68.031"
                  y="0px"
                  x="0px"
                >
                  <g fill="#fff">
                    <path d="M86.641,45.601c-3.697,0-7.037-0.408-10.012-3.385l3.834-3.833c1.942,1.938,4.467,2.208,6.269,2.208 c2.031,0,4.148-0.675,4.148-2.434c0-1.174-0.629-1.985-2.479-2.167l-3.699-0.36c-4.24-0.404-6.854-2.253-6.854-6.586 c0-4.869,4.282-7.485,9.064-7.485c3.653,0,6.72,0.632,8.976,2.75l-3.607,3.653c-1.354-1.217-3.43-1.576-5.459-1.576 c-2.344,0-3.336,1.082-3.336,2.254c0,0.857,0.361,1.85,2.436,2.03l3.7,0.361c4.643,0.45,6.992,2.932,6.992,6.9 C96.612,43.118,92.19,45.601,86.641,45.601z" />
                    <path d="M104.548,35.405c0,3.022,1.85,5.232,5.143,5.232c2.568,0,3.832-0.722,5.32-2.21l3.564,3.472 c-2.391,2.392-4.691,3.701-8.932,3.701c-5.547,0-10.867-2.526-10.867-12.045c0-7.668,4.148-11.997,10.236-11.997 c6.539,0,10.238,4.783,10.238,11.232v2.614H104.548z M112.938,28.863c-0.635-1.396-1.943-2.434-3.926-2.434 c-1.986,0-3.293,1.038-3.924,2.434c-0.361,0.859-0.494,1.491-0.541,2.529h8.932C113.433,30.354,113.298,29.723,112.938,28.863z" />
                    <path d="M127.685,35.405c0,3.022,1.852,5.232,5.141,5.232c2.572,0,3.836-0.722,5.324-2.21l3.562,3.472 c-2.391,2.392-4.691,3.701-8.93,3.701c-5.549,0-10.871-2.526-10.871-12.045c0-7.668,4.15-11.997,10.24-11.997 c6.539,0,10.238,4.783,10.238,11.232v2.614H127.685z M136.075,28.863c-0.633-1.396-1.941-2.434-3.924-2.434 c-1.986,0-3.295,1.038-3.926,2.434c-0.361,0.859-0.496,1.491-0.541,2.529h8.932C136.571,30.354,136.435,29.723,136.075,28.863z" />
                    <path d="M160.339,45.331l-5.77-9.792l-2.486,2.802v6.99h-5.861V13.214h5.861v18.224l7.805-9.608h7.084l-8.391,9.473l9.02,14.029 H160.339z" />
                  </g>
                  <path
                    fill="#fff"
                    d="M34.015,1.51c-17.952,0-32.506,14.552-32.506,32.507c0,17.952,14.554,32.505,32.506,32.505 c17.958,0,32.508-14.553,32.508-32.505C66.523,16.062,51.972,1.51,34.015,1.51z"
                  />
                </svg>
              </Box>
              <Text baseline={false}>
                <Box
                  style={{
                    marginTop: '-4px',
                    paddingLeft: '4px',
                    fontFamily:
                      'Roboto,Helvetica Neue,HelveticaNeue,Helvetica,Arial,sans-serif',
                    fontSize: '23px',
                    lineHeight: 'normal',
                    fontWeight: 200,
                    whiteSpace: 'nowrap',
                    color: '#fff',
                  }}
                >
                  employer
                </Box>
              </Text>
            </Inline>
          </Column>
          <Column width="content">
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
          </Column>
          <Column width="content">
            <Hidden below="desktop">
              <Button variant="ghost" tone="neutral">
                Create a job ad
              </Button>
            </Hidden>
          </Column>
        </Columns>
      </PageBlock>
    </Box>
  );
}

function EmployerFooter() {
  const [dropdown1, setDropdown1] = useState('International partners');
  const [dropdown2, setDropdown2] = useState('Partner services');

  return (
    <Box background="neutralLight" paddingY="large" paddingX="small">
      <Stack space="small" align="center">
        <Inline space="xsmall" align="center">
          <Text weight="strong" size="small">
            About SEEK
          </Text>
          <Text>|</Text>
          <Text weight="strong" size="small">
            <TextDropdown
              id="footer-partners"
              label="Options"
              value={dropdown1}
              onChange={(value) => setDropdown1(value)}
              options={['International partners', 'Option 2', 'Option 3']}
            />
          </Text>
          <Text>|</Text>
          <Text weight="strong" size="small">
            <TextDropdown
              id="footer-services"
              label="Options"
              value={dropdown2}
              onChange={(value) => setDropdown2(value)}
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
            Contact us <TextLink href="#">1300 658 700</TextLink>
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

type StepKey = 'classify' | 'adType' | 'write' | 'manage' | 'pay';

const stepOrder: Array<{ key: StepKey; label: string }> = [
  { key: 'classify', label: 'Classify' },
  { key: 'adType', label: 'Ad Type' },
  { key: 'write', label: 'Write' },
  { key: 'manage', label: 'Manage' },
  { key: 'pay', label: 'Pay & post' },
];

export function Page9() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [jobTitle, setJobTitle] = useState('');
  const [location, setLocation] = useState('');
  const [workType, setWorkType] = useState('Full-time');
  const [showSalary, setShowSalary] = useState(true);
  const [jobSalary, setJobSalary] = useState('');
  const [jobSummary, setJobSummary] = useState('');

  const [selectedQuestions, setSelectedQuestions] = useState<
    Record<string, boolean>
  >({
    rightToWork: false,
    msOffice: false,
    baseSalary: false,
    notice: false,
    policeCheck: false,
    medicalCheck: false,
    driversLicence: false,
    accessToCar: false,
  });

  const selectedCount = useMemo(
    () => Object.values(selectedQuestions).filter(Boolean).length,
    [selectedQuestions],
  );

  return (
    <>
      <Page footer={<EmployerFooter />}>
        <Stack space="xxlarge">
          <EmployerHeader companyName="Sherwood Cafe" />

          <PageBlock width="medium" component="main">
            <Stack space="xlarge">
              <Stack space="small">
                <Heading level="2">Create a job ad</Heading>
                <Text tone="secondary">
                  Prototype ported from Playroom. This page focuses on layout +
                  state scaffolding (steps, screening selection, preview).
                </Text>
              </Stack>

              <TabsProvider>
                <Stack space="large">
                  <Tabs divider="full">
                    {stepOrder.map((s) => (
                      <Tab key={s.key}>{s.label}</Tab>
                    ))}
                  </Tabs>

                  <TabPanels>
                    <TabPanel>
                      <Stack space="large">
                        <Heading level="3">Role information</Heading>
                        <Columns space="gutter" collapseBelow="tablet">
                          <Column>
                            <Stack space="medium">
                              <TextField
                                label="Job title"
                                value={jobTitle}
                                onChange={(e) =>
                                  setJobTitle(e.currentTarget.value)
                                }
                                placeholder="Enter a simple job title (e.g. Sales Assistant)"
                              />
                              <TextField
                                label="Location"
                                value={location}
                                onChange={(e) =>
                                  setLocation(e.currentTarget.value)
                                }
                                placeholder="Enter a suburb, city or region (e.g. Canberra)"
                              />
                              <TextField
                                label="Work type"
                                value={workType}
                                onChange={(e) =>
                                  setWorkType(e.currentTarget.value)
                                }
                                placeholder="Full-time"
                              />
                            </Stack>
                          </Column>
                          <Column width="content">
                            <Box
                              background="neutralLight"
                              padding="medium"
                              borderRadius="large"
                              style={{ width: 280 }}
                            >
                              <Stack space="medium">
                                <Text weight="strong">Your job ad</Text>
                                {jobTitle || location ? (
                                  <>
                                    {jobTitle ? (
                                      <Text size="small">{jobTitle}</Text>
                                    ) : null}
                                    {location ? (
                                      <Text size="small">{location}</Text>
                                    ) : null}
                                    <Divider />
                                    <Columns space="gutter">
                                      <Column>
                                        <Text size="small">From</Text>
                                      </Column>
                                      <Column width="content">
                                        <Text size="small">
                                          <Strong>$350.00</Strong>{' '}
                                          <Secondary>+GST</Secondary>
                                        </Text>
                                      </Column>
                                    </Columns>
                                  </>
                                ) : (
                                  <Text size="small">
                                    Enter your role information to get the
                                    starting price of your job ad.
                                  </Text>
                                )}
                              </Stack>
                            </Box>
                          </Column>
                        </Columns>
                      </Stack>
                    </TabPanel>

                    <TabPanel>
                      <Stack space="large">
                        <Heading level="3">Select an ad type</Heading>
                        <Text tone="secondary">
                          (Port note) The full pricing tiles are intentionally
                          trimmed in this prototype page.
                        </Text>
                        <Card>
                          <Stack space="medium">
                            <Columns
                              space="gutter"
                              collapseBelow="tablet"
                              alignY="center"
                            >
                              <Column>
                                <Text weight="strong">Premium</Text>
                                <Text tone="secondary">
                                  Featured listing to attract more candidates
                                </Text>
                              </Column>
                              <Column width="content">
                                <Button tone="formAccent">Selected</Button>
                              </Column>
                            </Columns>
                          </Stack>
                        </Card>
                      </Stack>
                    </TabPanel>

                    <TabPanel>
                      <Stack space="large">
                        <Heading level="3">Write</Heading>
                        <TextField
                          label="Job summary"
                          value={jobSummary}
                          onChange={(e) => setJobSummary(e.currentTarget.value)}
                          placeholder="Write a compelling statement about your role…"
                        />
                        <TextField
                          label="Salary shown on ad (optional)"
                          value={jobSalary}
                          onChange={(e) => setJobSalary(e.currentTarget.value)}
                          placeholder="e.g. $50,000 + annual bonus"
                          disabled={!showSalary}
                          tertiaryLabel={
                            <TooltipRenderer
                              tooltip={<Text>Shown to candidates.</Text>}
                            >
                              {({ triggerProps }) => (
                                <Box aria-label="Help" {...triggerProps}>
                                  <IconHelp />
                                </Box>
                              )}
                            </TooltipRenderer>
                          }
                        />
                        <Checkbox
                          label="Show salary on ad"
                          checked={showSalary}
                          onChange={(e) =>
                            setShowSalary(e.currentTarget.checked)
                          }
                        />
                      </Stack>
                    </TabPanel>

                    <TabPanel>
                      <Stack space="large">
                        <Inline space="xsmall" alignY="center">
                          <Heading level="3">Screening questions</Heading>
                          <TooltipRenderer
                            tooltip={<Text>How screening questions work</Text>}
                          >
                            {({ triggerProps }) => (
                              <Box aria-label="Help" {...triggerProps}>
                                <IconHelp />
                              </Box>
                            )}
                          </TooltipRenderer>
                          <Text size="large">
                            <Secondary>(optional)</Secondary>
                          </Text>
                        </Inline>
                        <Text tone="secondary">
                          Select up to 8 questions. This prototype keeps the
                          selection state and surfaces a preview.
                        </Text>
                        <Text>
                          <Strong>{selectedCount}</Strong>/8 questions selected
                        </Text>

                        <Stack space="small">
                          {[
                            {
                              key: 'rightToWork',
                              label: 'Right to work in Australia',
                            },
                            {
                              key: 'msOffice',
                              label: 'Microsoft Office experience',
                            },
                            {
                              key: 'baseSalary',
                              label: 'Expected annual base salary',
                            },
                            { key: 'notice', label: 'Notice period' },
                            { key: 'policeCheck', label: 'Police check' },
                            { key: 'medicalCheck', label: 'Medical check' },
                            {
                              key: 'driversLicence',
                              label: "Driver's licence",
                            },
                            { key: 'accessToCar', label: 'Access to a car' },
                          ].map((q) => (
                            <Card key={q.key}>
                              <Box padding="small">
                                <Checkbox
                                  label={q.label}
                                  checked={Boolean(selectedQuestions[q.key])}
                                  onChange={(e) => {
                                    const next = e.currentTarget.checked;
                                    setSelectedQuestions((prev) => ({
                                      ...prev,
                                      [q.key]: next,
                                    }));
                                  }}
                                  disabled={
                                    !selectedQuestions[q.key] &&
                                    selectedCount >= 8
                                  }
                                />
                              </Box>
                            </Card>
                          ))}
                        </Stack>
                      </Stack>
                    </TabPanel>

                    <TabPanel>
                      <Stack space="large">
                        <Heading level="3">Pay & post</Heading>
                        <Text tone="secondary">
                          Final confirmation and preview. (Prototype)
                        </Text>
                        <Actions>
                          <Button
                            tone="brandAccent"
                            onClick={() => setPreviewOpen(true)}
                          >
                            Preview
                          </Button>
                          <Button variant="ghost">Post my ad</Button>
                        </Actions>
                      </Stack>
                    </TabPanel>
                  </TabPanels>
                </Stack>
              </TabsProvider>
            </Stack>
          </PageBlock>
        </Stack>
      </Page>

      <Drawer
        title="Preview"
        description={<Text tone="secondary">Job ad preview (prototype).</Text>}
        width="medium"
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
      >
        <Box paddingTop="small">
          <TabsProvider>
            <Stack space="large">
              <Tabs divider="full">
                <Tab>Job details</Tab>
                <Tab>Search results</Tab>
              </Tabs>

              <TabPanels>
                <TabPanel>
                  <Stack space="medium">
                    <Text tone="secondary" align="right" size="small">
                      <TextLink href="#" weight="weak" icon={<IconNewWindow />}>
                        Print Preview
                      </TextLink>
                    </Text>

                    <Box
                      borderRadius="standard"
                      padding="xxsmall"
                      boxShadow="borderNeutralLight"
                    >
                      <Stack space="xxsmall" dividers>
                        <Box
                          background="surface"
                          padding="xsmall"
                          borderRadius="standard"
                        >
                          <Inline space="xxsmall">
                            {[0, 1, 2].map((i) => (
                              <Box
                                key={i}
                                borderRadius="full"
                                style={{
                                  height: 8,
                                  width: 8,
                                  background: vars.borderColor.neutralLight,
                                }}
                              />
                            ))}
                          </Inline>
                        </Box>

                        <Box
                          paddingX="small"
                          paddingY="large"
                          background="surface"
                        >
                          <Stack space="large">
                            <Stack space="small">
                              <Heading level="2">
                                {jobTitle || 'Job title'} <IconNewWindow />
                              </Heading>
                              <Text size="large">Sherwood Cafe</Text>
                            </Stack>

                            <Stack space="small">
                              {location ? <Text>{location}</Text> : null}
                              {workType ? <Text>{workType}</Text> : null}
                              {showSalary && jobSalary ? (
                                <Text>{jobSalary}</Text>
                              ) : null}
                            </Stack>

                            {jobSummary ? <Text>{jobSummary}</Text> : null}

                            {selectedCount > 0 ? (
                              <Stack space="small">
                                <Heading level="3">Employer Questions</Heading>
                                <Stack space="xsmall">
                                  {Object.entries(selectedQuestions)
                                    .filter(([, v]) => v)
                                    .map(([k]) => (
                                      <Text key={k}>• {k}</Text>
                                    ))}
                                </Stack>
                              </Stack>
                            ) : null}

                            <Inline space="xsmall">
                              <Button tone="brandAccent">Quick apply</Button>
                              <Button variant="soft">Save</Button>
                            </Inline>
                          </Stack>
                        </Box>
                      </Stack>
                    </Box>
                  </Stack>
                </TabPanel>

                <TabPanel>
                  <Card>
                    <Stack space="medium">
                      <Text weight="strong">Mock search result</Text>
                      <Text tone="secondary">
                        This tab is a placeholder in the port — the original
                        Playroom version renders a full results card.
                      </Text>
                    </Stack>
                  </Card>
                </TabPanel>
              </TabPanels>
            </Stack>
          </TabsProvider>
        </Box>
      </Drawer>
    </>
  );
}
