import React from 'react';

// The logo animation from the original splash-screen.lottie, drawn with inline SVG and CSS
// (see "Splash screen" in globals.css) so it needs no player script or WebAssembly download.
const SplashScreen = () => (
    <div className="flex flex-col gap-12 px-12 items-center justify-center w-full h-dvh text-center bg-black">
        <svg
            viewBox="0 0 120 120"
            className="w-40 h-40"
            fill="none"
            stroke="#fff"
            strokeWidth={10}
            strokeLinecap="butt"
            strokeLinejoin="miter"
            aria-hidden
        >
            <circle className="splash-part splash-part-1" cx="56" cy="42" r="5" fill="#fff" stroke="none" />
            <circle className="splash-part splash-part-2" cx="74" cy="42" r="5" fill="#fff" stroke="none" />
            <path className="splash-part splash-part-3" d="M23 62C23 50.9543 31.9543 42 43 42" />
            <path className="splash-part splash-part-4" d="M43 82C54.0457 82 63 73.0457 63 62H43" />
            <path className="splash-part splash-part-5" d="M72 82C83.0457 82 92 73.0457 92 62V37" />
        </svg>
    </div>
);

export default SplashScreen;
