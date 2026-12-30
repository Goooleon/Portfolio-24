'use client'

import React, { useRef, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

type ResponsiveVideoProps = {
  mediaType: 'image' | 'video';
  src: string;
  moduleClassName?: string;
  aspectRatio?: string; // Reserves space until the video has loaded
};

const ResponsiveVideo: React.FC<ResponsiveVideoProps> = ({
  mediaType,
  src,
  moduleClassName = '',
  aspectRatio = '16 / 9',
}) => {
  const mediaRef = useRef<HTMLVideoElement | null>(null);

  // Use useInView hook to detect when the component is visible
  const { ref, inView } = useInView({
    triggerOnce: true, // Only trigger the animation once
    threshold: 0.5, // Trigger when 50% of the component is visible
  });

  // Start downloading the video shortly before it scrolls into view
  const { ref: nearRef, inView: isNear } = useInView({
    triggerOnce: true,
    rootMargin: '800px 0px',
  });

  useEffect(() => {
    // Play video if it's in view and the media type is video
    if (inView && mediaType === 'video' && mediaRef.current) {
      // Browsers may refuse autoplay (e.g. low power mode); the first frame stays visible
      mediaRef.current.play().catch(() => {});
    }
  }, [inView, mediaType]);

  // Apply transition effects based on inView status
  const animationClass = `transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`;

  return (
    <div ref={ref} className={`${animationClass} flex w-full md:items-start ${moduleClassName}`}>
      <div
        ref={nearRef}
        className="w-full h-full relative rounded-lg md:rounded-2xl overflow-hidden">
          <video
            ref={mediaRef}
            src={src}
            preload={isNear ? 'auto' : 'none'}
            muted
            loop
            playsInline
            autoPlay={inView}
            style={{ width: '100%', height: '100%', aspectRatio, objectFit: 'cover' }}
          />
      </div>
    </div>
  );
};

export default ResponsiveVideo;
