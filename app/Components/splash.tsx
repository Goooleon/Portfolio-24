import React from 'react';

// The logo animation from the original splash-screen.lottie, drawn with inline SVG and CSS
// (see "Splash screen" in globals.css) so it needs no player script or WebAssembly download.
// Each part makes one turn; the outer parts take longer. The splash fades out after 1s, so keep
// every duration within that.
// Each part is its own <svg> so the browser can keep it turning smoothly while the page loads.
const PARTS = [
    { duration: '200ms', shape: <circle cx="56" cy="42" r="5" fill="#fff" stroke="none" /> },
    { duration: '400ms', shape: <circle cx="74" cy="42" r="5" fill="#fff" stroke="none" /> },
    { duration: '600ms', shape: <path d="M23 62C23 50.9543 31.9543 42 43 42" /> },
    { duration: '800ms', shape: <path d="M43 82C54.0457 82 63 73.0457 63 62H43" /> },
    { duration: '1000ms', shape: <path d="M72 82C83.0457 82 92 73.0457 92 62V37" /> },
];

const SplashScreen = () => (
    <div className="flex flex-col gap-12 px-12 items-center justify-center w-full h-dvh text-center bg-black">
        <div className="relative w-40 h-40">
            {PARTS.map(({ duration, shape }) => (
                <svg
                    key={duration}
                    viewBox="0 0 120 120"
                    className="splash-part absolute inset-0 w-full h-full"
                    style={{ animationDuration: duration }}
                    fill="none"
                    stroke="#fff"
                    strokeWidth={10}
                    aria-hidden
                >
                    {shape}
                </svg>
            ))}
        </div>
    </div>
);

export default SplashScreen;
