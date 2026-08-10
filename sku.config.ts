import type { SkuConfig } from 'sku';

const skuConfig = {
  clientEntry: 'src/client.tsx',
  renderEntry: 'src/render.tsx',
  environments: ['development', 'production'],
  publicPath: '/path/to/public/assets/', // <-- Required for sku build output
  routes: [
    { route: '/', name: 'home' },
    { route: '/templates', name: 'templates' },
    { route: '/templates/talent-search', name: 'talent-search' },
    { route: '/templates/screening', name: 'screening' },
    { route: '/templates/employer-dashboard', name: 'employer-dashboard' },
    { route: '/templates/job-ad-builder', name: 'job-ad-builder' },
    { route: '/templates/candidate-homepage', name: 'candidate-homepage' },
    {
      route: '/templates/conversational-onboarding',
      name: 'conversational-onboarding',
    },
    {
      route: '/templates/conversational-onboarding/home',
      name: 'conversational-onboarding-home',
    },
  ],
  testRunner: 'vitest',
  bundler: 'vite',
} satisfies SkuConfig;

export default skuConfig;
