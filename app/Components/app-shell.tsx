import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import SplashScreen from './splash';

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Covers the page while the logo plays once, then fades out with CSS alone.
          The page renders and loads underneath it instead of waiting for it. */}
      <div className="splash-overlay" aria-hidden>
        <SplashScreen />
      </div>
      {children}
      <Analytics />
    </>
  );
}
