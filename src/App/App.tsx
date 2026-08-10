import 'braid-design-system/reset';

import { BraidProvider } from 'braid-design-system';
import seekJobs from 'braid-design-system/themes/seekJobs';
import { StrictMode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { templateRouteElements } from '../templates/templateRoutes.js';

import { AppRouter } from './AppRouter.js';
import { NextSteps } from './NextSteps.js';
import { SeekSansLinks } from './SeekSansLinks.js';

interface AppProps {
  environment: 'development' | 'production';
  /** Current path during sku static pre-render (from renderApp `route`). */
  location?: string;
}

export const App = ({ environment, location }: AppProps) => (
  <StrictMode>
    <SeekSansLinks />
    <BraidProvider theme={seekJobs}>
      <AppRouter location={location}>
        <Routes>
          <Route path="/" element={<NextSteps environment={environment} />} />
          {templateRouteElements}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppRouter>
    </BraidProvider>
  </StrictMode>
);
