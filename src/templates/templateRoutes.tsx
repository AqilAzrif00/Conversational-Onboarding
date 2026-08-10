import { Route } from 'react-router-dom';

import { CareerFeedPage } from '../App/CareerFeedPage.js';
import { ConversationalOnboardingPage } from '../App/ConversationalOnboarding/ConversationalOnboardingPage.js';
import { Page2 } from '../App/Page2.js';
import { Page3 } from '../App/Page3.js';
import { Page7 } from '../App/Page7.js';
import { Page9 } from '../App/Page9.js';
import { PostOnboardingHome } from '../App/PostOnboardingHome.js';

import { TemplatesLandingPage } from './TemplatesLandingPage.js';

/** Drop these inside your App `<Routes>` (see integrate/APP-ROUTES.md). */
export const templateRouteElements = (
  <>
    <Route path="/templates" element={<TemplatesLandingPage />} />
    <Route path="/templates/talent-search" element={<Page2 />} />
    <Route path="/templates/screening" element={<Page3 />} />
    <Route path="/templates/employer-dashboard" element={<Page7 />} />
    <Route path="/templates/job-ad-builder" element={<Page9 />} />
    <Route path="/templates/candidate-homepage" element={<CareerFeedPage />} />
    <Route
      path="/templates/conversational-onboarding"
      element={<ConversationalOnboardingPage />}
    />
    <Route
      path="/templates/conversational-onboarding/home"
      element={<PostOnboardingHome />}
    />
  </>
);
