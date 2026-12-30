'use client'

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

const isOnScreen = (img: HTMLImageElement) => {
    const box = img.getBoundingClientRect();
    return box.width > 0 && box.top < window.innerHeight && box.bottom > 0;
};

// Plays a large animation on top of a still image. The download waits until the page and the
// images on screen have finished, so it doesn't compete with them for bandwidth.
const AnimatedOverlay: React.FC<{ src: string }> = ({ src }) => {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        let cancelled = false;

        const waitForImages = async () => {
            const pending = Array.from(document.images).filter((img) => !img.complete && isOnScreen(img));
            await Promise.all(pending.map((img) => new Promise((resolve) => {
                img.addEventListener('load', resolve, { once: true });
                img.addEventListener('error', resolve, { once: true });
            })));
            if (!cancelled) setReady(true);
        };

        if (document.readyState === 'complete') {
            waitForImages();
        } else {
            window.addEventListener('load', waitForImages, { once: true });
        }

        return () => {
            cancelled = true;
            window.removeEventListener('load', waitForImages);
        };
    }, []);

    if (!ready) return null;

    // unoptimized: serve the file as is, to keep its animation
    return <Image src={src} alt="" fill unoptimized loading="lazy" className="object-cover" />;
};

export default AnimatedOverlay;
