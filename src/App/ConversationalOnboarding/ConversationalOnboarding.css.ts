import { style } from '@vanilla-extract/css';
import { vars } from 'braid-design-system/css';

export const navLogo = style({
  display: 'block',
  height: vars.space.large,
});

export const chromeFill = style({
  display: 'flex',
  flexDirection: 'column',
  height: '100dvh',
  maxHeight: '100dvh',
  overflow: 'hidden',
});

export const chromeMain = style({
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
  overflow: 'hidden',
});

export const chromeSection = style({
  flexShrink: 0,
});

export const pageFill = style({
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
  overflow: 'hidden',
});

export const pageFillInner = style({
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
  overflow: 'hidden',
  width: '100%',
  marginLeft: 'auto',
  marginRight: 'auto',
  gap: vars.space.large,
});

export const chatColumn = style({
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
  overflow: 'hidden',
  gap: vars.space.small,
});

export const chatShell = style({
  borderRadius: vars.borderRadius.xlarge,
  borderWidth: vars.borderWidth.standard,
  borderStyle: 'solid',
  borderColor: vars.borderColor.neutralLight,
  backgroundColor: vars.backgroundColor.surface,
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
  overflow: 'hidden',
});

export const chatScroll = style({
  flex: 1,
  minHeight: 0,
  overflowY: 'auto',
  overscrollBehavior: 'contain',
});

export const stepInputs = style({
  // 72px: xxlarge (64) + xxsmall (8)
  paddingLeft: `calc(${vars.space.xxlarge} + ${vars.space.xxsmall})`,
});

export const agentBubble = style({
  display: 'inline-block',
  maxWidth: '85%',
  borderRadius: vars.borderRadius.large,
  borderBottomLeftRadius: 0,
  backgroundColor: vars.backgroundColor.infoLight,
  paddingBlock: vars.space.small,
  paddingInline: vars.space.medium,
});

export const userBubble = style({
  display: 'inline-block',
  maxWidth: '85%',
  borderRadius: vars.borderRadius.large,
  backgroundColor: vars.backgroundColor.brandAccentSoft,
  paddingBlock: vars.space.small,
  paddingInline: vars.space.medium,
});

export const userMessageRow = style({});

export const editButton = style({
  opacity: 0,
  selectors: {
    [`${userMessageRow}:hover &`]: {
      opacity: 1,
    },
    [`${userMessageRow}:focus-within &`]: {
      opacity: 1,
    },
  },
  '@media': {
    '(hover: none)': {
      opacity: 1,
    },
  },
});

export const uploadDropzone = style({
  borderRadius: vars.borderRadius.large,
  borderWidth: vars.borderWidth.large,
  borderStyle: 'dashed',
  borderColor: vars.borderColor.neutralLight,
  backgroundColor: vars.backgroundColor.surface,
});

export const foundRolesBanner = style({
  borderRadius: vars.borderRadius.large,
  backgroundColor: vars.backgroundColor.promoteLight,
});

export const roleCard = style({
  borderRadius: vars.borderRadius.large,
  borderWidth: vars.borderWidth.standard,
  borderStyle: 'solid',
  borderColor: vars.borderColor.neutralLight,
  backgroundColor: vars.backgroundColor.surface,
});

export const heroBackground = style({
  minHeight: `calc(${vars.space.xxxlarge} + ${vars.space.large})`,
  backgroundColor: vars.backgroundColor.brand,
});

export const agentSidebar = style({
  borderRadius: vars.borderRadius.xlarge,
  borderWidth: vars.borderWidth.standard,
  borderStyle: 'solid',
  borderColor: vars.borderColor.neutralLight,
  backgroundColor: vars.backgroundColor.surface,
});

export const askInput = style({
  borderRadius: vars.borderRadius.large,
  borderWidth: vars.borderWidth.standard,
  borderStyle: 'solid',
  borderColor: vars.borderColor.neutralLight,
  backgroundColor: vars.backgroundColor.surface,
});
