import { Badge, Box, IconAI, Inline, Stack, Text } from 'braid-design-system';
import { useEffect, useReducer, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

import { CandidateSiteChrome } from './CandidateSiteChrome.js';
import { ChatBubbles } from './ChatBubbles.js';
import * as styles from './ConversationalOnboarding.css.js';
import { createInitialState, onboardingReducer } from './onboardingState.js';
import { ActiveStep } from './steps.js';

interface ConversationalOnboardingPageProps {
  environment?: 'development' | 'production';
}

export function ConversationalOnboardingPage(
  _props: ConversationalOnboardingPageProps,
) {
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(
    onboardingReducer,
    undefined,
    createInitialState,
  );
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl) {
      return;
    }

    if (state.editingStep) {
      const editingForm = scrollEl.querySelector('[data-editing-form]');
      editingForm?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      return;
    }

    scrollEl.scrollTo({
      top: scrollEl.scrollHeight,
      behavior: 'smooth',
    });
  }, [
    state.messages.length,
    state.activeStep,
    state.editingStep,
    state.answers.careerMode,
  ]);

  return (
    <CandidateSiteChrome activeNav="profile" fillHeight footerVariant="minimal">
      <Box paddingY="large" className={styles.pageFill}>
        <Box width="full" maxWidth="medium" className={styles.pageFillInner}>
          <Box className={styles.chatColumn}>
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

            <Box className={styles.chatShell} padding="large">
              <Box className={styles.chatScroll} ref={scrollRef}>
                <Stack space="large">
                  <ChatBubbles
                    messages={state.messages}
                    answers={state.answers}
                    dispatch={dispatch}
                    editingStep={state.editingStep}
                    onEdit={(step) => dispatch({ type: 'EDIT_STEP', step })}
                  />
                  {!state.editingStep ? (
                    <ActiveStep
                      step={state.activeStep}
                      answers={state.answers}
                      dispatch={dispatch}
                      onSaveAndContinue={() =>
                        navigate('/templates/conversational-onboarding/home')
                      }
                    />
                  ) : null}
                </Stack>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </CandidateSiteChrome>
  );
}
