import { style } from '@vanilla-extract/css';
import { vars } from 'braid-design-system/css';

export const heroBackground = style({
  minHeight: `calc(${vars.space.xxxlarge} + ${vars.space.large})`,
  backgroundColor: vars.backgroundColor.brand,
});

export const heroSvg = style({
  display: 'block',
  height: '100%',
});

export const heroDecor = style({
  pointerEvents: 'none',
});

export const heroFieldLabel = style({
  color: vars.foregroundColor.neutralInverted,
});

export const heroCenterSpacer = style({
  flexBasis: vars.contentWidth.medium,
  flexShrink: 0,
});

const promoImageBase = style({
  width: '100%',
  aspectRatio: '346 / 393',
  backgroundRepeat: 'no-repeat',
  backgroundSize: 'contain',
  backgroundPosition: 'bottom',
});

export const promoImageJobs = style([
  promoImageBase,
  {
    backgroundImage:
      'url("https://th.jobsdb.com/static/ca-search-ui/houston/922f1f19e6e2759129f9.png")',
  },
]);

export const promoImagePeople = style([
  promoImageBase,
  {
    backgroundImage:
      'url("https://th.jobsdb.com/static/ca-search-ui/houston/33a99e7cd9168ba33433.png")',
  },
]);

export const jobLogoFrame = style({
  backgroundColor: vars.backgroundColor.surface,
  padding: vars.borderWidth.standard,
  borderRadius: vars.borderRadius.small,
});

export const jobLogoWell = style({
  display: 'flex',
  alignItems: 'center',
  height: vars.space.xxlarge,
  minWidth: vars.space.xxlarge,
  maxWidth: `calc(${vars.space.xxxlarge} + ${vars.space.xxsmall})`,
  borderRadius: vars.borderRadius.small,
});

export const jobLogoImg = style({
  maxHeight: '100%',
  maxWidth: '100%',
  objectFit: 'contain',
});

export const recentSearchText = style({
  whiteSpace: 'nowrap',
});

export const navLogo = style({
  display: 'block',
  height: vars.space.large,
});
