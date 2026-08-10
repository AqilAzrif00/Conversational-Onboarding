import {
  Autosuggest,
  Badge,
  Box,
  Button,
  ButtonIcon,
  Column,
  Columns,
  Dropdown,
  IconCompose,
  IconDocument,
  IconLocation,
  IconSearch,
  IconUpload,
  IconWorkExperience,
  Inline,
  List,
  RadioGroup,
  RadioItem,
  Stack,
  Text,
  TextField,
  TextLink,
  TextLinkButton,
  Textarea,
} from 'braid-design-system';
import { useMemo, useState } from 'react';

import * as styles from './ConversationalOnboarding.css.js';
import { LOCATION_SUGGESTIONS, ROLE_SUGGESTIONS } from './mockData.js';
import type {
  Answers,
  CareerMode,
  OnboardingAction,
  StepId,
} from './onboardingState.js';

interface ActiveStepProps {
  step: StepId;
  answers: Answers;
  dispatch: (action: OnboardingAction) => void;
  onSaveAndContinue?: () => void;
}

function ConfirmRow({
  canConfirm,
  onConfirm,
  skipLabel,
  onSkip,
  confirmLabel = 'Confirm',
}: {
  canConfirm: boolean;
  onConfirm: () => void;
  skipLabel?: string;
  onSkip?: () => void;
  confirmLabel?: string;
}) {
  return (
    <Inline space="small" align="right" alignY="center">
      {skipLabel && onSkip ? (
        <TextLinkButton onClick={onSkip}>{skipLabel}</TextLinkButton>
      ) : null}
      <Button
        tone="brandAccent"
        onClick={() => {
          if (canConfirm) {
            onConfirm();
          }
        }}
      >
        {confirmLabel}
      </Button>
    </Inline>
  );
}

function filterSuggestions(query: string, options: string[]) {
  const q = query.trim().toLowerCase();
  if (!q) {
    return options.slice(0, 8).map((text) => ({ text }));
  }
  return options
    .filter((text) => text.toLowerCase().includes(q))
    .slice(0, 8)
    .map((text) => ({ text }));
}

function NameStep({
  answers,
  dispatch,
}: {
  answers: Answers;
  dispatch: (action: OnboardingAction) => void;
}) {
  const [firstName, setFirstName] = useState(answers.firstName);
  const [lastName, setLastName] = useState(answers.lastName);
  const canConfirm = firstName.trim().length > 0 && lastName.trim().length > 0;

  return (
    <Stack space="medium">
      <Columns space="small" collapseBelow="tablet">
        <Column>
          <TextField
            id="first-name"
            label="First name"
            placeholder="Name 1"
            value={firstName}
            onChange={(e) => setFirstName(e.currentTarget.value)}
          />
        </Column>
        <Column>
          <TextField
            id="last-name"
            label="Last name"
            placeholder="Name 2"
            value={lastName}
            onChange={(e) => setLastName(e.currentTarget.value)}
          />
        </Column>
      </Columns>
      <ConfirmRow
        canConfirm={canConfirm}
        onConfirm={() =>
          dispatch({
            type: 'CONFIRM_NAME',
            firstName: firstName.trim(),
            lastName: lastName.trim(),
          })
        }
      />
    </Stack>
  );
}

function RoleStep({
  answers,
  dispatch,
}: {
  answers: Answers;
  dispatch: (action: OnboardingAction) => void;
}) {
  const [value, setValue] = useState<{ text: string }>({
    text: answers.role,
  });
  const suggestions = useMemo(
    () => filterSuggestions(value.text, ROLE_SUGGESTIONS),
    [value.text],
  );

  return (
    <Stack space="medium">
      <Autosuggest
        id="role-title"
        label="Role title"
        placeholder="Enter Role"
        icon={<IconWorkExperience />}
        value={value}
        onChange={setValue}
        suggestions={suggestions}
      />
      <ConfirmRow
        canConfirm={value.text.trim().length > 0}
        onConfirm={() =>
          dispatch({ type: 'CONFIRM_ROLE', role: value.text.trim() })
        }
      />
    </Stack>
  );
}

function LocationStep({
  dispatch,
  initialValue = '',
  label = 'Location',
  placeholder = 'Enter location',
  onConfirm,
}: {
  dispatch?: (action: OnboardingAction) => void;
  initialValue?: string;
  label?: string;
  placeholder?: string;
  onConfirm?: (location: string) => void;
}) {
  const [value, setValue] = useState<{ text: string }>({ text: initialValue });
  const suggestions = useMemo(
    () => filterSuggestions(value.text, LOCATION_SUGGESTIONS),
    [value.text],
  );

  return (
    <Stack space="medium">
      <Autosuggest
        id={`location-${label}`}
        label={label}
        placeholder={placeholder}
        icon={<IconLocation />}
        value={value}
        onChange={setValue}
        suggestions={suggestions}
      />
      <ConfirmRow
        canConfirm={value.text.trim().length > 0}
        onConfirm={() => {
          const location = value.text.trim();
          if (onConfirm) {
            onConfirm(location);
          } else if (dispatch) {
            dispatch({ type: 'CONFIRM_LOCATION', location });
          }
        }}
      />
    </Stack>
  );
}

function HomeConfirmStep({
  answers,
  dispatch,
}: {
  answers: Answers;
  dispatch: (action: OnboardingAction) => void;
}) {
  return (
    <Stack space="small">
      <Inline space="small" align="right" collapseBelow="tablet">
        <Button
          tone="neutral"
          variant="ghost"
          onClick={() => dispatch({ type: 'CONFIRM_HOME_THIS' })}
        >
          {`Set ${answers.workLocation} as home location`}
        </Button>
        <Button
          tone="neutral"
          variant="ghost"
          onClick={() => dispatch({ type: 'CONFIRM_HOME_ELSEWHERE_CHOICE' })}
        >
          Set home location elsewhere
        </Button>
      </Inline>
    </Stack>
  );
}

function SalaryStep({
  answers,
  dispatch,
}: {
  answers: Answers;
  dispatch: (action: OnboardingAction) => void;
}) {
  const [amount, setAmount] = useState(answers.salaryAmount);
  const [period, setPeriod] = useState<'Annual' | 'Monthly'>(
    answers.salaryPeriod,
  );

  return (
    <Stack space="medium">
      <Columns space="small" collapseBelow="tablet" alignY="bottom">
        <Column>
          <TextField
            id="salary-amount"
            label="Salary"
            prefix="AUD"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.currentTarget.value)}
            inputMode="numeric"
          />
        </Column>
        <Column width="1/3">
          <Dropdown
            id="salary-period"
            label=" "
            value={period}
            onChange={(e) =>
              setPeriod(e.currentTarget.value as 'Annual' | 'Monthly')
            }
          >
            <option value="Annual">Annual</option>
            <option value="Monthly">Monthly</option>
          </Dropdown>
        </Column>
      </Columns>
      <ConfirmRow
        canConfirm={amount.trim().length > 0}
        onConfirm={() =>
          dispatch({
            type: 'CONFIRM_SALARY',
            amount: amount.trim(),
            period,
          })
        }
      />
    </Stack>
  );
}

function DetailsStep({
  answers,
  dispatch,
}: {
  answers: Answers;
  dispatch: (action: OnboardingAction) => void;
}) {
  const [details, setDetails] = useState(answers.details);

  return (
    <Stack space="medium">
      <Textarea
        id="additional-details"
        label="Additional details"
        placeholder="Enter details"
        value={details}
        onChange={(e) => setDetails(e.currentTarget.value)}
      />
      <ConfirmRow
        canConfirm={details.trim().length > 0}
        onConfirm={() =>
          dispatch({
            type: 'CONFIRM_DETAILS',
            details: details.trim(),
          })
        }
        skipLabel="Skip"
        onSkip={() => dispatch({ type: 'SKIP_DETAILS' })}
      />
    </Stack>
  );
}

function RoleCard({
  role,
  onAdd,
  onExclude,
  showActions,
}: {
  role: Answers['roles'][number];
  onAdd?: () => void;
  onExclude?: () => void;
  showActions?: boolean;
}) {
  return (
    <Box className={styles.roleCard} padding="medium">
      <Stack space="small">
        <Columns space="small" alignY="top">
          <Column>
            <Stack space="xxsmall">
              <Text weight="strong">{role.title}</Text>
              <Text size="small">{role.company}</Text>
              <Text size="small" tone="secondary">
                {role.period}
              </Text>
            </Stack>
          </Column>
          <Column width="content">
            <Inline space="xxsmall" alignY="center">
              {role.status === 'added' ? (
                <Badge tone="positive">Added to profile</Badge>
              ) : null}
              <ButtonIcon
                id={`edit-role-${role.id}`}
                icon={<IconCompose />}
                label="Edit role"
                variant="transparent"
                size="small"
              />
            </Inline>
          </Column>
        </Columns>
        <List>
          {role.bullets.map((bullet) => (
            <Text key={bullet} size="small">
              {bullet}
            </Text>
          ))}
        </List>
        {showActions && role.status === 'pending' ? (
          <Inline space="small">
            <Button tone="formAccent" onClick={onAdd}>
              Add to Profile
            </Button>
            <Button tone="neutral" variant="ghost" onClick={onExclude}>
              Don&apos;t include
            </Button>
          </Inline>
        ) : null}
      </Stack>
    </Box>
  );
}

function CareerEmpty({
  dispatch,
}: {
  dispatch: (action: OnboardingAction) => void;
}) {
  return (
    <Stack space="medium">
      <Stack space="small" align="center">
        <IconSearch size="large" tone="secondary" />
        <Text tone="secondary">No roles have been added yet</Text>
      </Stack>
      <Inline space="small" align="center" collapseBelow="tablet">
        <Button
          tone="formAccent"
          variant="ghost"
          onClick={() => dispatch({ type: 'ADD_MANUAL_ROLE' })}
        >
          + Add role
        </Button>
      </Inline>
      <Inline space="small" align="center" collapseBelow="tablet">
        <Button
          tone="neutral"
          variant="ghost"
          onClick={() => dispatch({ type: 'SET_CAREER_MODE', mode: 'upload' })}
        >
          Upload Resumé instead
        </Button>
        <Button
          tone="neutral"
          variant="ghost"
          onClick={() => dispatch({ type: 'SET_NO_EXPERIENCE' })}
        >
          I have no experience
        </Button>
      </Inline>
      <ConfirmRow
        canConfirm
        onConfirm={() => dispatch({ type: 'CONFIRM_CAREER' })}
        skipLabel="Skip"
        onSkip={() => dispatch({ type: 'SKIP_CAREER' })}
      />
    </Stack>
  );
}

function CareerUpload({
  dispatch,
}: {
  dispatch: (action: OnboardingAction) => void;
}) {
  return (
    <Stack space="medium">
      <Box className={styles.uploadDropzone} padding="xlarge">
        <Stack space="medium" align="center">
          <IconDocument size="large" tone="secondary" />
          <Text align="center">
            Drag &amp; drop your resumé here or simply browse for a file.
          </Text>
          <Button
            tone="formAccent"
            onClick={() => dispatch({ type: 'UPLOAD_RESUME' })}
          >
            Browse
          </Button>
        </Stack>
      </Box>
      <Inline space="small" align="right" collapseBelow="tablet">
        <Button
          tone="neutral"
          variant="ghost"
          onClick={() => dispatch({ type: 'SET_CAREER_MODE', mode: 'manual' })}
        >
          Enter career history instead
        </Button>
        <Button
          tone="neutral"
          variant="ghost"
          onClick={() => dispatch({ type: 'SET_NO_EXPERIENCE' })}
        >
          I have no experience
        </Button>
      </Inline>
      <Columns space="small" alignY="center">
        <Column>
          <Text>
            <TextLink
              href="#"
              onClick={(e) => {
                e.preventDefault();
                dispatch({ type: 'SET_CAREER_MODE', mode: 'empty' });
              }}
            >
              Back
            </TextLink>
          </Text>
        </Column>
        <Column width="content">
          <ConfirmRow
            canConfirm
            onConfirm={() => dispatch({ type: 'CONFIRM_CAREER' })}
            skipLabel="Skip"
            onSkip={() => dispatch({ type: 'SKIP_CAREER' })}
          />
        </Column>
      </Columns>
    </Stack>
  );
}

function CareerUploaded({
  answers,
  dispatch,
}: {
  answers: Answers;
  dispatch: (action: OnboardingAction) => void;
}) {
  const visibleRoles = answers.roles.filter((r) => r.status !== 'excluded');

  return (
    <Stack space="medium">
      <Box boxShadow="borderNeutralLight" borderRadius="large" padding="medium">
        <Columns space="small" alignY="center">
          <Column width="content">
            <IconDocument tone="formAccent" />
          </Column>
          <Column>
            <Stack space="xxsmall">
              <Inline space="xxsmall" alignY="center">
                <Text weight="strong">Resume.docx</Text>
                <Badge tone="positive">New</Badge>
                <Badge tone="neutral">Default</Badge>
              </Inline>
              <Text size="xsmall" tone="secondary">
                Added less than a minute ago
              </Text>
            </Stack>
          </Column>
        </Columns>
      </Box>

      <Button
        tone="formAccent"
        variant="ghost"
        icon={<IconUpload />}
        onClick={() => dispatch({ type: 'REUPLOAD_RESUME' })}
      >
        Reupload resumé
      </Button>

      <Box className={styles.foundRolesBanner} padding="medium">
        <Text>
          We found these roles in your resume. Add them to your SEEK Profile so
          employers can see your complete information.
        </Text>
      </Box>

      <Stack space="small">
        {visibleRoles.map((role) => (
          <RoleCard key={role.id} role={role} />
        ))}
      </Stack>

      <Button
        tone="formAccent"
        variant="ghost"
        onClick={() => dispatch({ type: 'ADD_MANUAL_ROLE' })}
      >
        + Add another role
      </Button>

      <Inline space="small" align="right" collapseBelow="tablet">
        <Button
          tone="neutral"
          variant="ghost"
          onClick={() => dispatch({ type: 'SET_CAREER_MODE', mode: 'manual' })}
        >
          Enter career history instead
        </Button>
        <Button
          tone="neutral"
          variant="ghost"
          onClick={() => dispatch({ type: 'SET_NO_EXPERIENCE' })}
        >
          I have no experience
        </Button>
      </Inline>

      <ConfirmRow
        canConfirm
        onConfirm={() => dispatch({ type: 'CONFIRM_CAREER' })}
        skipLabel="Skip"
        onSkip={() => dispatch({ type: 'SKIP_CAREER' })}
        confirmLabel="Next"
      />
    </Stack>
  );
}

function CareerManual({
  answers,
  dispatch,
}: {
  answers: Answers;
  dispatch: (action: OnboardingAction) => void;
}) {
  return (
    <Stack space="medium">
      {answers.roles.length === 0 ? (
        <Stack space="small" align="center">
          <IconSearch size="large" tone="secondary" />
          <Text tone="secondary">No roles have been added yet</Text>
        </Stack>
      ) : (
        <Stack space="small">
          {answers.roles
            .filter((r) => r.status !== 'excluded')
            .map((role) => (
              <RoleCard key={role.id} role={role} />
            ))}
        </Stack>
      )}

      <Button
        tone="formAccent"
        variant="ghost"
        onClick={() => dispatch({ type: 'ADD_MANUAL_ROLE' })}
      >
        + Add role
      </Button>

      <Inline space="small" align="right" collapseBelow="tablet">
        <Button
          tone="neutral"
          variant="ghost"
          onClick={() => dispatch({ type: 'SET_CAREER_MODE', mode: 'upload' })}
        >
          Upload Resumé instead
        </Button>
        <Button
          tone="neutral"
          variant="ghost"
          onClick={() => dispatch({ type: 'SET_NO_EXPERIENCE' })}
        >
          I have no experience
        </Button>
      </Inline>

      <ConfirmRow
        canConfirm
        onConfirm={() => dispatch({ type: 'CONFIRM_CAREER' })}
        skipLabel="Skip"
        onSkip={() => dispatch({ type: 'SKIP_CAREER' })}
      />
    </Stack>
  );
}

function CareerStep({
  answers,
  dispatch,
}: {
  answers: Answers;
  dispatch: (action: OnboardingAction) => void;
}) {
  if (answers.noExperience) {
    return (
      <Stack space="medium">
        <Text>No experience noted. You can continue or add roles later.</Text>
        <Inline space="small" align="right">
          <Button
            tone="neutral"
            variant="ghost"
            onClick={() => dispatch({ type: 'SET_CAREER_MODE', mode: 'empty' })}
          >
            Back to resumé upload
          </Button>
          <ConfirmRow
            canConfirm
            onConfirm={() => dispatch({ type: 'CONFIRM_CAREER' })}
          />
        </Inline>
      </Stack>
    );
  }

  const mode: CareerMode = answers.careerMode;

  if (mode === 'upload') {
    return <CareerUpload dispatch={dispatch} />;
  }
  if (mode === 'uploaded') {
    return <CareerUploaded answers={answers} dispatch={dispatch} />;
  }
  if (mode === 'manual') {
    return <CareerManual answers={answers} dispatch={dispatch} />;
  }
  return <CareerEmpty dispatch={dispatch} />;
}

function VisibilityStep({
  answers,
  dispatch,
}: {
  answers: Answers;
  dispatch: (action: OnboardingAction) => void;
}) {
  const [visibility, setVisibility] = useState<Answers['visibility']>(
    answers.visibility,
  );

  return (
    <Stack space="medium">
      <RadioGroup
        id="profile-visibility"
        label="Profile visibility"
        value={visibility}
        onChange={(e) =>
          setVisibility(e.currentTarget.value as Answers['visibility'])
        }
      >
        <RadioItem
          label="Public"
          badge={<Badge tone="promote">Recommended</Badge>}
          value="public"
          description="Your partial profile is searchable. Only employers can view your full profile, resumé and contact details."
        />
        <RadioItem
          label="Standard"
          value="standard"
          description="Some employers can view your profile and resumé and can contact you directly or via SEEK."
        />
        <RadioItem
          label="Limited"
          value="limited"
          description="Some employers can access your profile, but not your resumé and can only contact you via SEEK."
        />
        <RadioItem
          label="Hidden"
          value="hidden"
          description="Employers cannot search for you. Your profile can only be seen by employers as part of your applications."
        />
      </RadioGroup>
      <ConfirmRow
        canConfirm
        onConfirm={() => dispatch({ type: 'CONFIRM_VISIBILITY', visibility })}
      />
    </Stack>
  );
}

function SummaryStep({ onSaveAndContinue }: { onSaveAndContinue: () => void }) {
  return (
    <Inline space="none" align="right">
      <Button tone="brandAccent" onClick={onSaveAndContinue}>
        Save &amp; continue
      </Button>
    </Inline>
  );
}

export function ActiveStep({
  step,
  answers,
  dispatch,
  onSaveAndContinue,
}: ActiveStepProps) {
  let content = null;

  switch (step) {
    case 'name':
      content = <NameStep answers={answers} dispatch={dispatch} />;
      break;
    case 'role':
      content = <RoleStep answers={answers} dispatch={dispatch} />;
      break;
    case 'location':
      content = (
        <LocationStep dispatch={dispatch} initialValue={answers.workLocation} />
      );
      break;
    case 'homeConfirm':
      content = <HomeConfirmStep answers={answers} dispatch={dispatch} />;
      break;
    case 'homeElsewhere':
      content = (
        <LocationStep
          label="Home location"
          placeholder="Enter home location"
          initialValue={
            answers.homeLocation !== answers.workLocation
              ? answers.homeLocation
              : ''
          }
          onConfirm={(homeLocation) =>
            dispatch({ type: 'CONFIRM_HOME_ELSEWHERE', homeLocation })
          }
        />
      );
      break;
    case 'salary':
      content = <SalaryStep answers={answers} dispatch={dispatch} />;
      break;
    case 'details':
      content = <DetailsStep answers={answers} dispatch={dispatch} />;
      break;
    case 'career':
      content = <CareerStep answers={answers} dispatch={dispatch} />;
      break;
    case 'visibility':
      content = <VisibilityStep answers={answers} dispatch={dispatch} />;
      break;
    case 'summary':
      content = onSaveAndContinue ? (
        <SummaryStep onSaveAndContinue={onSaveAndContinue} />
      ) : null;
      break;
    default:
      return null;
  }

  return (
    <Box key={step} className={styles.stepInputs}>
      {content}
    </Box>
  );
}
