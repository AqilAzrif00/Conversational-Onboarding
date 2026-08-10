import { AGENT_COPY, EXTRACTED_RESUME_ROLES } from './mockData.js';

export type StepId =
  | 'name'
  | 'role'
  | 'location'
  | 'homeConfirm'
  | 'homeElsewhere'
  | 'salary'
  | 'details'
  | 'career'
  | 'visibility'
  | 'summary';

export type CareerMode = 'empty' | 'upload' | 'uploaded' | 'manual';

export type RoleStatus = 'pending' | 'added' | 'excluded';

export interface CareerRole {
  id: string;
  title: string;
  company: string;
  period: string;
  bullets: string[];
  status: RoleStatus;
}

export interface Answers {
  firstName: string;
  lastName: string;
  role: string;
  workLocation: string;
  homeLocation: string;
  salaryAmount: string;
  salaryPeriod: 'Annual' | 'Monthly';
  details: string;
  careerMode: CareerMode;
  resumeUploaded: boolean;
  roles: CareerRole[];
  visibility: 'public' | 'standard' | 'limited' | 'hidden';
  noExperience: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'agent' | 'user';
  text: string;
  editableStep?: StepId;
}

export interface OnboardingState {
  activeStep: StepId;
  answers: Answers;
  messages: ChatMessage[];
  messageSeq: number;
  /** Step being re-answered without wiping later chat progress. */
  editingStep: StepId | null;
  /** Step to restore after an in-place edit is confirmed. */
  resumeStep: StepId | null;
}

function createId(seq: number): string {
  return `msg-${seq}`;
}

function agentMessages(
  seqStart: number,
  texts: string[],
): { messages: ChatMessage[]; nextSeq: number } {
  let seq = seqStart;
  const messages = texts.map((text) => {
    seq += 1;
    return { id: createId(seq), role: 'agent' as const, text };
  });
  return { messages, nextSeq: seq };
}

function userMessage(
  seq: number,
  text: string,
  editableStep: StepId,
): { message: ChatMessage; nextSeq: number } {
  const nextSeq = seq + 1;
  return {
    message: {
      id: createId(nextSeq),
      role: 'user',
      text,
      editableStep,
    },
    nextSeq,
  };
}

export function createInitialState(): OnboardingState {
  const { messages, nextSeq } = agentMessages(0, [AGENT_COPY.greet]);
  return {
    activeStep: 'name',
    answers: {
      firstName: '',
      lastName: '',
      role: '',
      workLocation: '',
      homeLocation: '',
      salaryAmount: '',
      salaryPeriod: 'Annual',
      details: '',
      careerMode: 'empty',
      resumeUploaded: false,
      roles: [],
      visibility: 'public',
      noExperience: false,
    },
    messages,
    messageSeq: nextSeq,
    editingStep: null,
    resumeStep: null,
  };
}

export type OnboardingAction =
  | {
      type: 'CONFIRM_NAME';
      firstName: string;
      lastName: string;
    }
  | { type: 'CONFIRM_ROLE'; role: string }
  | { type: 'CONFIRM_LOCATION'; location: string }
  | { type: 'CONFIRM_HOME_THIS' }
  | { type: 'CONFIRM_HOME_ELSEWHERE_CHOICE' }
  | { type: 'CONFIRM_HOME_ELSEWHERE'; homeLocation: string }
  | {
      type: 'CONFIRM_SALARY';
      amount: string;
      period: 'Annual' | 'Monthly';
    }
  | { type: 'CONFIRM_DETAILS'; details: string }
  | { type: 'SKIP_DETAILS' }
  | { type: 'SET_CAREER_MODE'; mode: CareerMode }
  | { type: 'UPLOAD_RESUME' }
  | { type: 'REUPLOAD_RESUME' }
  | { type: 'ADD_ROLE_TO_PROFILE'; id: string }
  | { type: 'EXCLUDE_ROLE'; id: string }
  | { type: 'ADD_MANUAL_ROLE' }
  | { type: 'SET_NO_EXPERIENCE' }
  | { type: 'CONFIRM_CAREER' }
  | { type: 'SKIP_CAREER' }
  | {
      type: 'CONFIRM_VISIBILITY';
      visibility: Answers['visibility'];
    }
  | { type: 'EDIT_STEP'; step: StepId };

function salaryLabel(amount: string, period: 'Annual' | 'Monthly'): string {
  const cleaned = amount.replace(/,/g, '');
  const formatted = Number(cleaned).toLocaleString('en-AU');
  const periodWord = period === 'Annual' ? 'annually' : 'monthly';
  return `$${formatted} ${periodWord}`;
}

function beginEdit(state: OnboardingState, step: StepId): OnboardingState {
  return {
    ...state,
    activeStep: step,
    editingStep: step,
    resumeStep: state.resumeStep ?? state.activeStep,
  };
}

function completeEdit(
  state: OnboardingState,
  answers: Answers,
  messages: ChatMessage[],
  messageSeq = state.messageSeq,
): OnboardingState {
  return {
    ...state,
    answers,
    messages,
    messageSeq,
    activeStep: state.resumeStep ?? state.activeStep,
    editingStep: null,
    resumeStep: null,
  };
}

function replaceUserMessageText(
  messages: ChatMessage[],
  step: StepId,
  text: string,
): ChatMessage[] {
  return messages.map((m) =>
    m.role === 'user' && m.editableStep === step ? { ...m, text } : m,
  );
}

function patchFirstAgentAfter(
  messages: ChatMessage[],
  afterStep: StepId,
  text: string,
): ChatMessage[] {
  const idx = messages.findIndex(
    (m) => m.role === 'user' && m.editableStep === afterStep,
  );
  if (idx < 0) {
    return messages;
  }

  for (let i = idx + 1; i < messages.length; i += 1) {
    if (messages[i].role === 'agent') {
      return messages.map((m, messageIdx) =>
        messageIdx === i ? { ...m, text } : m,
      );
    }
  }

  return messages;
}

function refreshSummaryMessage(
  messages: ChatMessage[],
  answers: Answers,
): ChatMessage[] {
  if (!answers.role || !answers.salaryAmount) {
    return messages;
  }

  const visibilityIdx = messages.findIndex(
    (m) => m.role === 'user' && m.editableStep === 'visibility',
  );
  if (visibilityIdx < 0) {
    return messages;
  }

  const salary = salaryLabel(answers.salaryAmount, answers.salaryPeriod);
  const location = answers.homeLocation || answers.workLocation;
  const text = AGENT_COPY.summary(answers.role, location, salary);

  for (let i = visibilityIdx + 1; i < messages.length; i += 1) {
    if (messages[i].role === 'agent') {
      return messages.map((m, messageIdx) =>
        messageIdx === i ? { ...m, text } : m,
      );
    }
  }

  return messages;
}

function refreshDependentAgentCopy(
  messages: ChatMessage[],
  answers: Answers,
  editedStep: StepId,
): ChatMessage[] {
  let next = messages;

  switch (editedStep) {
    case 'name':
      next = patchFirstAgentAfter(
        next,
        'name',
        AGENT_COPY.thanksName(answers.firstName),
      );
      break;
    case 'role':
      next = patchFirstAgentAfter(
        next,
        'role',
        AGENT_COPY.gotRole(answers.role),
      );
      break;
    case 'location':
      next = patchFirstAgentAfter(
        next,
        'location',
        AGENT_COPY.askHomeConfirm(answers.workLocation),
      );
      break;
    case 'homeConfirm':
    case 'homeElsewhere': {
      const location = answers.homeLocation || answers.workLocation;
      const afterStep = next.some(
        (m) => m.role === 'user' && m.editableStep === 'homeElsewhere',
      )
        ? 'homeElsewhere'
        : 'homeConfirm';
      next = patchFirstAgentAfter(
        next,
        afterStep,
        AGENT_COPY.keepLocation(location),
      );
      break;
    }
    default:
      break;
  }

  return refreshSummaryMessage(next, answers);
}

export function onboardingReducer(
  state: OnboardingState,
  action: OnboardingAction,
): OnboardingState {
  switch (action.type) {
    case 'EDIT_STEP':
      return beginEdit(state, action.step);

    case 'CONFIRM_NAME': {
      if (state.editingStep === 'name') {
        const answers = {
          ...state.answers,
          firstName: action.firstName,
          lastName: action.lastName,
        };
        const fullName = `${action.firstName} ${action.lastName}`.trim();
        let messages = replaceUserMessageText(state.messages, 'name', fullName);
        messages = refreshDependentAgentCopy(messages, answers, 'name');
        return completeEdit(state, answers, messages);
      }

      const fullName = `${action.firstName} ${action.lastName}`.trim();
      const user = userMessage(state.messageSeq, fullName, 'name');
      const agent = agentMessages(user.nextSeq, [
        AGENT_COPY.thanksName(action.firstName),
        AGENT_COPY.askRole,
      ]);
      return {
        ...state,
        activeStep: 'role',
        answers: {
          ...state.answers,
          firstName: action.firstName,
          lastName: action.lastName,
        },
        messages: [...state.messages, user.message, ...agent.messages],
        messageSeq: agent.nextSeq,
      };
    }

    case 'CONFIRM_ROLE': {
      if (state.editingStep === 'role') {
        const answers = { ...state.answers, role: action.role };
        let messages = replaceUserMessageText(
          state.messages,
          'role',
          action.role,
        );
        messages = refreshDependentAgentCopy(messages, answers, 'role');
        return completeEdit(state, answers, messages);
      }

      const user = userMessage(state.messageSeq, action.role, 'role');
      const agent = agentMessages(user.nextSeq, [
        AGENT_COPY.gotRole(action.role),
        AGENT_COPY.askLocation,
      ]);
      return {
        ...state,
        activeStep: 'location',
        answers: { ...state.answers, role: action.role },
        messages: [...state.messages, user.message, ...agent.messages],
        messageSeq: agent.nextSeq,
      };
    }

    case 'CONFIRM_LOCATION': {
      if (state.editingStep === 'location') {
        const homeMatchesWork =
          state.answers.homeLocation === state.answers.workLocation;
        const answers = {
          ...state.answers,
          workLocation: action.location,
          homeLocation: homeMatchesWork
            ? action.location
            : state.answers.homeLocation,
        };
        let messages = replaceUserMessageText(
          state.messages,
          'location',
          action.location,
        );
        messages = refreshDependentAgentCopy(messages, answers, 'location');
        if (homeMatchesWork) {
          messages = refreshDependentAgentCopy(
            messages,
            answers,
            'homeConfirm',
          );
        }
        return completeEdit(state, answers, messages);
      }

      const user = userMessage(state.messageSeq, action.location, 'location');
      const agent = agentMessages(user.nextSeq, [
        AGENT_COPY.askHomeConfirm(action.location),
      ]);
      return {
        ...state,
        activeStep: 'homeConfirm',
        answers: {
          ...state.answers,
          workLocation: action.location,
          homeLocation: action.location,
        },
        messages: [...state.messages, user.message, ...agent.messages],
        messageSeq: agent.nextSeq,
      };
    }

    case 'CONFIRM_HOME_THIS': {
      if (
        state.editingStep === 'homeConfirm' ||
        state.editingStep === 'homeElsewhere'
      ) {
        const location = state.answers.workLocation;
        const answers = { ...state.answers, homeLocation: location };
        let messages = replaceUserMessageText(
          state.messages,
          'homeConfirm',
          'This location',
        );
        messages = messages.filter(
          (m) => !(m.role === 'user' && m.editableStep === 'homeElsewhere'),
        );
        messages = refreshDependentAgentCopy(messages, answers, 'homeConfirm');
        return completeEdit(state, answers, messages);
      }

      const location = state.answers.workLocation;
      const user = userMessage(
        state.messageSeq,
        'This location',
        'homeConfirm',
      );
      const agent = agentMessages(user.nextSeq, [
        AGENT_COPY.keepLocation(location),
        AGENT_COPY.askSalary,
      ]);
      return {
        ...state,
        activeStep: 'salary',
        answers: { ...state.answers, homeLocation: location },
        messages: [...state.messages, user.message, ...agent.messages],
        messageSeq: agent.nextSeq,
      };
    }

    case 'CONFIRM_HOME_ELSEWHERE_CHOICE': {
      if (
        state.editingStep === 'homeConfirm' ||
        state.editingStep === 'homeElsewhere'
      ) {
        const messages = replaceUserMessageText(
          state.messages,
          'homeConfirm',
          'Elsewhere',
        );
        return {
          ...state,
          activeStep: 'homeElsewhere',
          editingStep: 'homeElsewhere',
          messages,
        };
      }

      const user = userMessage(state.messageSeq, 'Elsewhere', 'homeConfirm');
      return {
        ...state,
        activeStep: 'homeElsewhere',
        messages: [...state.messages, user.message],
        messageSeq: user.nextSeq,
      };
    }

    case 'CONFIRM_HOME_ELSEWHERE': {
      if (
        state.editingStep === 'homeElsewhere' ||
        state.editingStep === 'homeConfirm'
      ) {
        const answers = {
          ...state.answers,
          homeLocation: action.homeLocation,
        };
        const existingIdx = state.messages.findIndex(
          (m) => m.role === 'user' && m.editableStep === 'homeElsewhere',
        );

        let messages: ChatMessage[];
        let messageSeq = state.messageSeq;

        if (existingIdx >= 0) {
          messages = replaceUserMessageText(
            state.messages,
            'homeElsewhere',
            action.homeLocation,
          );
        } else {
          const homeConfirmIdx = state.messages.findIndex(
            (m) => m.role === 'user' && m.editableStep === 'homeConfirm',
          );
          const user = userMessage(
            state.messageSeq,
            action.homeLocation,
            'homeElsewhere',
          );
          messages = [
            ...state.messages.slice(0, homeConfirmIdx + 1),
            user.message,
            ...state.messages.slice(homeConfirmIdx + 1),
          ];
          messageSeq = user.nextSeq;
        }

        messages = refreshDependentAgentCopy(
          messages,
          answers,
          'homeElsewhere',
        );
        return completeEdit(state, answers, messages, messageSeq);
      }

      const user = userMessage(
        state.messageSeq,
        action.homeLocation,
        'homeElsewhere',
      );
      const agent = agentMessages(user.nextSeq, [
        AGENT_COPY.keepLocation(action.homeLocation),
        AGENT_COPY.askSalary,
      ]);
      return {
        ...state,
        activeStep: 'salary',
        answers: { ...state.answers, homeLocation: action.homeLocation },
        messages: [...state.messages, user.message, ...agent.messages],
        messageSeq: agent.nextSeq,
      };
    }

    case 'CONFIRM_SALARY': {
      if (state.editingStep === 'salary') {
        const label = salaryLabel(action.amount, action.period);
        const answers = {
          ...state.answers,
          salaryAmount: action.amount,
          salaryPeriod: action.period,
        };
        let messages = replaceUserMessageText(state.messages, 'salary', label);
        messages = refreshDependentAgentCopy(messages, answers, 'salary');
        return completeEdit(state, answers, messages);
      }

      const label = salaryLabel(action.amount, action.period);
      const user = userMessage(state.messageSeq, label, 'salary');
      const agent = agentMessages(user.nextSeq, [
        AGENT_COPY.thanksSalary,
        AGENT_COPY.askDetails,
      ]);
      return {
        ...state,
        activeStep: 'details',
        answers: {
          ...state.answers,
          salaryAmount: action.amount,
          salaryPeriod: action.period,
        },
        messages: [...state.messages, user.message, ...agent.messages],
        messageSeq: agent.nextSeq,
      };
    }

    case 'CONFIRM_DETAILS': {
      if (state.editingStep === 'details') {
        const answers = { ...state.answers, details: action.details };
        let messages = replaceUserMessageText(
          state.messages,
          'details',
          action.details,
        );
        messages = refreshDependentAgentCopy(messages, answers, 'details');
        return completeEdit(state, answers, messages);
      }

      const user = userMessage(state.messageSeq, action.details, 'details');
      const agent = agentMessages(user.nextSeq, [
        AGENT_COPY.thanksDetails,
        AGENT_COPY.askCareer,
      ]);
      return {
        ...state,
        activeStep: 'career',
        answers: {
          ...state.answers,
          details: action.details,
          careerMode: 'empty',
        },
        messages: [...state.messages, user.message, ...agent.messages],
        messageSeq: agent.nextSeq,
      };
    }

    case 'SKIP_DETAILS': {
      if (state.editingStep === 'details') {
        const answers = { ...state.answers, details: '' };
        let messages = state.messages.filter(
          (m) => !(m.role === 'user' && m.editableStep === 'details'),
        );
        messages = refreshDependentAgentCopy(messages, answers, 'details');
        return completeEdit(state, answers, messages);
      }

      const agent = agentMessages(state.messageSeq, [
        AGENT_COPY.thanksDetails,
        AGENT_COPY.askCareer,
      ]);
      return {
        ...state,
        activeStep: 'career',
        answers: { ...state.answers, details: '', careerMode: 'empty' },
        messages: [...state.messages, ...agent.messages],
        messageSeq: agent.nextSeq,
      };
    }

    case 'SET_CAREER_MODE':
      return {
        ...state,
        answers: {
          ...state.answers,
          careerMode: action.mode,
          resumeUploaded:
            action.mode === 'uploaded' ? state.answers.resumeUploaded : false,
          roles:
            action.mode === 'uploaded' || action.mode === 'manual'
              ? state.answers.roles
              : [],
          noExperience: false,
        },
      };

    case 'UPLOAD_RESUME':
      return {
        ...state,
        answers: {
          ...state.answers,
          careerMode: 'uploaded',
          resumeUploaded: true,
          noExperience: false,
          roles: EXTRACTED_RESUME_ROLES.map((r) => ({
            ...r,
            status: 'added' as const,
          })),
        },
      };

    case 'REUPLOAD_RESUME':
      return {
        ...state,
        answers: {
          ...state.answers,
          careerMode: 'upload',
          resumeUploaded: false,
          roles: [],
          noExperience: false,
        },
      };

    case 'ADD_ROLE_TO_PROFILE':
      return {
        ...state,
        answers: {
          ...state.answers,
          roles: state.answers.roles.map((r) =>
            r.id === action.id ? { ...r, status: 'added' } : r,
          ),
        },
      };

    case 'EXCLUDE_ROLE':
      return {
        ...state,
        answers: {
          ...state.answers,
          roles: state.answers.roles.map((r) =>
            r.id === action.id ? { ...r, status: 'excluded' } : r,
          ),
        },
      };

    case 'ADD_MANUAL_ROLE': {
      const nextIndex = state.answers.roles.length + 1;
      const role: CareerRole = {
        id: `manual-${nextIndex}`,
        title: 'Customer Service Representative',
        company: 'Park hill soccer club',
        period: 'Dec 2016 - Mar 2017 (4 months)',
        bullets: [
          'Served customers',
          'Handled cash including operating of cash register',
        ],
        status: 'added',
      };
      return {
        ...state,
        answers: {
          ...state.answers,
          careerMode: 'manual',
          noExperience: false,
          roles: [...state.answers.roles, role],
        },
      };
    }

    case 'SET_NO_EXPERIENCE':
      return {
        ...state,
        answers: {
          ...state.answers,
          noExperience: true,
          careerMode: 'empty',
          resumeUploaded: false,
          roles: [],
        },
      };

    case 'CONFIRM_CAREER':
    case 'SKIP_CAREER': {
      const agent = agentMessages(state.messageSeq, [AGENT_COPY.askVisibility]);
      return {
        ...state,
        activeStep: 'visibility',
        messages: [...state.messages, ...agent.messages],
        messageSeq: agent.nextSeq,
      };
    }

    case 'CONFIRM_VISIBILITY': {
      if (state.editingStep === 'visibility') {
        const label =
          action.visibility.charAt(0).toUpperCase() +
          action.visibility.slice(1);
        const answers = {
          ...state.answers,
          visibility: action.visibility,
        };
        let messages = replaceUserMessageText(
          state.messages,
          'visibility',
          label,
        );
        messages = refreshDependentAgentCopy(messages, answers, 'visibility');
        return completeEdit(state, answers, messages);
      }

      const label =
        action.visibility.charAt(0).toUpperCase() + action.visibility.slice(1);
      const user = userMessage(state.messageSeq, label, 'visibility');
      const salary = salaryLabel(
        state.answers.salaryAmount,
        state.answers.salaryPeriod,
      );
      const location = state.answers.homeLocation || state.answers.workLocation;
      const agent = agentMessages(user.nextSeq, [
        AGENT_COPY.summary(state.answers.role, location, salary),
      ]);
      return {
        ...state,
        activeStep: 'summary',
        answers: { ...state.answers, visibility: action.visibility },
        messages: [...state.messages, user.message, ...agent.messages],
        messageSeq: agent.nextSeq,
      };
    }

    default:
      return state;
  }
}
