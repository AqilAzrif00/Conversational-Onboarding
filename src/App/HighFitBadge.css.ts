import { style } from '@vanilla-extract/css';
import { vars } from 'braid-design-system/css';

/** Pink → promote purple — SEEK high-fit badge gradient */
export const highFitGradient = `linear-gradient(90deg, ${vars.borderColor.brandAccent} 0%, ${vars.borderColor.promote} 100%)`;

/** Outlined pill — 8px horizontal padding, tight vertical padding for ~24px height */
export const root = style({
  display: 'inline-flex',
  alignItems: 'center',
  flexShrink: 0,
  maxWidth: 'max-content',
  paddingTop: '2px',
  paddingBottom: '2px',
  paddingLeft: vars.space.xxsmall,
  paddingRight: vars.space.xxsmall,
  borderRadius: vars.borderRadius.standard,
  border: '1px solid transparent',
  background: `linear-gradient(${vars.backgroundColor.surface}, ${vars.backgroundColor.surface}) padding-box, ${highFitGradient} border-box`,
  cursor: 'default',
  whiteSpace: 'nowrap',
  verticalAlign: 'middle',
  // Prevent inherited 16px font metrics from adding extra inline strut height
  fontSize: 0,
  lineHeight: 0,
});

/** Match Braid `Badge` inline alignment when nested in body text */
export const inline = style({
  verticalAlign: 'middle',
  marginBottom: `calc(${vars.space.xxsmall} * -1)`,
  marginTop: `calc((${vars.space.xxsmall} + 0.2em) * -1)`,
});

export const row = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space.xxsmall,
  lineHeight: 0,
});

export const icon = style({
  display: 'block',
  flexShrink: 0,
  width: '16px',
  height: '16px',
});

/** SVG label — height matched to 16px icon row without extra vertical space */
export const labelSvg = style({
  display: 'block',
  flexShrink: 0,
  overflow: 'visible',
  height: '17px',
});

export const labelText = style({
  fontFamily: 'SeekSans, "SeekSans Fallback", Arial, Tahoma, sans-serif',
  fontSize: '12px',
  fontWeight: vars.textWeight.medium,
});
