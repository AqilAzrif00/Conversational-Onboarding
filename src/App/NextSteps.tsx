import {
  Badge,
  Box,
  Button,
  Card,
  ContentBlock,
  Divider,
  Heading,
  Inline,
  List,
  Page,
  Stack,
  Strong,
  Text,
  TextLink,
  Tiles,
} from 'braid-design-system';
import { useNavigate } from 'react-router-dom';

import { TEMPLATE_REGISTRY } from '../templates/registry.js';

import * as styles from './NextSteps.css';

interface NextStepsProps {
  environment: 'development' | 'production';
}

export function NextSteps({ environment }: NextStepsProps) {
  const navigate = useNavigate();

  return (
    <Page footer={<></>}>
      <Box
        paddingY="xxlarge"
        paddingX={{ mobile: 'small', tablet: 'gutter' }}
        background="customDark"
        className={styles.background}
      >
        <ContentBlock width="large">
          <Stack space="xxlarge">
            <Stack space="xlarge" align="center">
              <Stack space="medium" align="center">
                <Heading level="1" component="span">
                  🎉
                </Heading>
                <Heading level="1" weight="weak">
                  design-prototype starter
                </Heading>
              </Stack>
              <Stack space="medium" align="center">
                <Text size="large" align="center">
                  <Strong>Ready to explore.</Strong> This starter ships with
                  FY27 Braid page templates — employer flows, screening
                  workspaces, and a candidate career feed homepage.
                </Text>
                <Text tone="secondary">Environment: {environment}</Text>
              </Stack>
              <Button tone="brandAccent" onClick={() => navigate('/templates')}>
                Browse UI templates
              </Button>
            </Stack>

            <Box
              background="surface"
              borderRadius="xlarge"
              boxShadow="large"
              padding={{
                mobile: 'large',
                tablet: 'xlarge',
                desktop: 'xxlarge',
              }}
            >
              <Stack space="xlarge">
                <Stack space="large">
                  <Stack space="small">
                    <Badge tone="promote">Prototype library</Badge>
                    <Heading level="2">Included templates</Heading>
                    <Text>
                      Five standalone routes you can fork, remix, or use as
                      reference when building new screens. Each template
                      includes realistic layout patterns — drawers, tables,
                      multi-step flows, and data-heavy screening.
                    </Text>
                  </Stack>

                  <Tiles columns={{ mobile: 1, tablet: 2 }} space="large">
                    {TEMPLATE_REGISTRY.map((template) => (
                      <Card key={template.path}>
                        <Stack space="medium">
                          <Inline space="small" collapseBelow="tablet">
                            <Badge tone="promote">{template.shortLabel}</Badge>
                            {template.tags.map((tag) => (
                              <Badge key={tag} tone="neutral">
                                {tag}
                              </Badge>
                            ))}
                          </Inline>
                          <Stack space="small">
                            <Heading level="3">{template.title}</Heading>
                            <Text tone="secondary">{template.description}</Text>
                          </Stack>
                          <Box paddingTop="small">
                            <Button
                              tone="formAccent"
                              onClick={() => navigate(template.path)}
                            >
                              Open template
                            </Button>
                          </Box>
                        </Stack>
                      </Card>
                    ))}
                  </Tiles>
                </Stack>

                <Divider weight="strong" />

                <Stack space="large">
                  <Heading level="2">🧰 Tooling</Heading>
                  <Text>
                    Pre-configured for SEEK prototyping with sku, TypeScript,
                    Braid (
                    <TextLink href="https://seek-oss.github.io/braid-design-system/">
                      docs
                    </TextLink>
                    ), and SEEK design guidance in{' '}
                    <TextLink href="https://github.com/seek-oss/the-phantom-markdown">
                      the-phantom-markdown
                    </TextLink>
                    .
                  </Text>
                  <List>
                    <Text>
                      <TextLink href="https://seek-oss.github.io/sku/#/">
                        sku
                      </TextLink>{' '}
                      — build, test, and lint
                    </Text>
                    <Text>
                      <TextLink href="https://github.com/seek-oss/vocab/">
                        Vocab
                      </TextLink>{' '}
                      — i18n when you need it
                    </Text>
                    <Text>
                      <TextLink href="https://github.com/SEEK-Jobs/shared-web-assets">
                        Shared web assets
                      </TextLink>{' '}
                      — brand alignment
                    </Text>
                  </List>
                </Stack>

                <Divider weight="strong" />

                <Stack space="large">
                  <Heading level="2">🙋‍♂️ Support</Heading>
                  <List>
                    <Text>
                      <TextLink href="https://seekchat.slack.com/channels/sku-support">
                        #sku-support
                      </TextLink>{' '}
                      ·{' '}
                      <TextLink href="https://seekchat.slack.com/channels/braid-support">
                        #braid-support
                      </TextLink>
                    </Text>
                    <Text>
                      <TextLink href="https://seekchat.slack.com/channels/braid-design-support">
                        #braid-design-support
                      </TextLink>{' '}
                      — design patterns
                    </Text>
                  </List>
                </Stack>
              </Stack>
            </Box>
          </Stack>
        </ContentBlock>
      </Box>
    </Page>
  );
}
