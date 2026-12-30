import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import SplashScreen from './splash';

// Runs before the page is painted.
// - First page of a visit: holds the splash on its first frame until the browser has really drawn
//   it, so none of it is lost on a slow device or in a tab opened in the background. The visit only
//   counts as "seen" once the splash has finished, so leaving early doesn't use it up.
// - Later pages: hides the splash. sessionStorage lasts until the tab is closed.
// If the script or storage is blocked, the splash simply plays.
const splashScript = `(function(){
var d=document.documentElement.dataset,seen;
try{seen=sessionStorage.getItem('splash-seen')}catch(e){}
if(seen){d.splash='seen';return}
d.splash='wait';
requestAnimationFrame(function(){requestAnimationFrame(function(){d.splash='play'})});
document.addEventListener('animationend',function(e){
if(e.animationName==='splash-out')try{sessionStorage.setItem('splash-seen','1')}catch(e){}
});
})()`;

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: splashScript }} />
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
