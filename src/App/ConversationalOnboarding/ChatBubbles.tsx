import {
  Box,
  ButtonIcon,
  IconCompose,
  Inline,
  Stack,
  Text,
} from 'braid-design-system';

import * as styles from './ConversationalOnboarding.css.js';
import type {
  Answers,
  ChatMessage,
  OnboardingAction,
  StepId,
} from './onboardingState.js';
import { ActiveStep } from './steps.js';

interface ChatBubblesProps {
  messages: ChatMessage[];
  answers: Answers;
  dispatch: (action: OnboardingAction) => void;
  editingStep?: StepId | null;
  onEdit?: (step: StepId) => void;
}

function isInlineEditTarget(
  message: ChatMessage,
  editingStep: StepId | null | undefined,
  messages: ChatMessage[],
): boolean {
  if (!editingStep || message.role !== 'user') {
    return false;
  }

  if (message.editableStep === editingStep) {
    return true;
  }

  // Choosing "Elsewhere" while editing home — form replaces the homeConfirm bubble
  // until a homeElsewhere message exists.
  if (
    editingStep === 'homeElsewhere' &&
    message.editableStep === 'homeConfirm' &&
    !messages.some(
      (m) => m.role === 'user' && m.editableStep === 'homeElsewhere',
    )
  ) {
    return true;
  }

  return false;
}

export function ChatBubbles({
  messages,
  answers,
  dispatch,
  editingStep,
  onEdit,
}: ChatBubblesProps) {
  return (
    <Stack space="small">
      {messages.map((message) => {
        if (message.role === 'agent') {
          return (
            <Box key={message.id}>
              <Box className={styles.agentBubble}>
                <Text>{message.text}</Text>
              </Box>
            </Box>
          );
        }

        if (isInlineEditTarget(message, editingStep, messages)) {
          return (
            <Box key={message.id} data-editing-form>
              <ActiveStep
                step={editingStep!}
                answers={answers}
                dispatch={dispatch}
              />
            </Box>
          );
        }

        return (
          <Box key={message.id} className={styles.userMessageRow}>
            <Inline space="small" align="right" alignY="center">
              {message.editableStep && onEdit ? (
                <Box className={styles.editButton}>
                  <ButtonIcon
                    id={`edit-${message.id}`}
                    icon={<IconCompose />}
                    label="Edit answer"
                    variant="transparent"
                    size="small"
                    onClick={() => onEdit(message.editableStep!)}
                  />
                </Box>
              ) : null}
              <Box className={styles.userBubble}>
                <Text>{message.text}</Text>
              </Box>
            </Inline>
          </Box>
        );
      })}
    </Stack>
  );
}
