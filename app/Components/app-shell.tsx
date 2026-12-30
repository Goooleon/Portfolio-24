import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import SplashScreen from './splash';

// Runs before the page is painted, so a repeat page load never flashes the splash.
// sessionStorage lasts until the tab is closed; if it is blocked, the splash simply plays.
const skipSeenSplash = `try{if(sessionStorage.getItem('splash-seen')){document.documentElement.dataset.splashSeen=''}else{sessionStorage.setItem('splash-seen','1')}}catch(e){}`;

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: skipSeenSplash }} />
      {/* Covers the page while the logo plays once, then fades out with CSS alone, once per visit.
          The page renders and loads underneath it instead of waiting for it. */}
      <div className="splash-overlay" aria-hidden>
        <SplashScreen />
      </div>
      {children}
      <Analytics />
    </>
  );
}
