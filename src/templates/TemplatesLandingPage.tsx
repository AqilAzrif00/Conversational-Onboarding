import {
  Badge,
  Box,
  Button,
  Card,
  ContentBlock,
  Heading,
  Inline,
  Page,
  Stack,
  Strong,
  Text,
  Tiles,
} from 'braid-design-system';
import { useNavigate } from 'react-router-dom';

import { TEMPLATE_REGISTRY } from './registry.js';

export function TemplatesLandingPage() {
  const navigate = useNavigate();

  return (
    <Page footer={<></>}>
      <Box
        background="brand"
        paddingY={{ mobile: 'xlarge', tablet: 'xxlarge' }}
        paddingX="gutter"
      >
        <ContentBlock width="large">
          <Stack space="large">
            <Stack space="small">
              <Badge tone="neutral">UI templates</Badge>
              <Heading level="1">Braid page templates</Heading>
              <Text size="large">
                Ready-made SEEK UI flows for exploration and iteration. Each
                template opens as a standalone route.
              </Text>
            </Stack>
          </Stack>
        </ContentBlock>
      </Box>

      <ContentBlock width="large">
        <Box paddingY="xlarge" paddingX="gutter">
          <Stack space="xlarge">
            <Stack space="small">
              <Heading level="2">Templates</Heading>
              <Text tone="secondary">
                Imported from FY27 copilot-fy27. Registry:{' '}
                <Strong>src/templates/registry.ts</Strong>
              </Text>
            </Stack>

            <Tiles columns={{ mobile: 1, tablet: 2, desktop: 3 }} space="large">
              {TEMPLATE_REGISTRY.map((t) => (
                <Card key={t.path}>
                  <Stack space="medium">
                    <Inline space="small" collapseBelow="tablet">
                      <Badge tone="promote">{t.shortLabel}</Badge>
                      {t.tags.map((tag) => (
                        <Badge key={tag} tone="neutral">
                          {tag}
                        </Badge>
                      ))}
                    </Inline>
                    <Stack space="small">
                      <Heading level="3">{t.title}</Heading>
                      <Text tone="secondary">{t.description}</Text>
                    </Stack>
                    <Box paddingTop="small">
                      <Button
                        tone="brandAccent"
                        onClick={() => navigate(t.path)}
                      >
                        Open template
                      </Button>
                    </Box>
                  </Stack>
                </Card>
              ))}
            </Tiles>
          </Stack>
        </Box>
      </ContentBlock>
    </Page>
  );
}
