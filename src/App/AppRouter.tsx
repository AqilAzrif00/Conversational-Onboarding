import type { ReactNode } from 'react';
import { BrowserRouter, StaticRouter } from 'react-router-dom';

interface AppRouterProps {
  children: ReactNode;
  location?: string;
}

/** Browser routing on the client; StaticRouter during sku SSR pre-render. */
export function AppRouter({ children, location = '/' }: AppRouterProps) {
  if (typeof window === 'undefined') {
    return <StaticRouter location={location}>{children}</StaticRouter>;
  }

  return <BrowserRouter>{children}</BrowserRouter>;
}
