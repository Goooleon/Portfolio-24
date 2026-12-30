'use client'

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { useInView } from 'react-intersection-observer';

type FeatureListProps = {
  mediaType: 'image' | 'video';
  src: string;
  title: string;
  description: string;
  alt?: string;
  swap?: boolean; // Determine the order of media and text
  moduleClassName?: string;
};

const FeatureList: React.FC<FeatureListProps> = ({
  mediaType,
  src,
  title,
  description,
  alt = '',
  swap = false,
  moduleClassName = '',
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

  const layoutClass = swap ? 'md:flex-row-reverse' : 'md:flex-row';

  // Apply transition effects based on inView status
  const animationClass = `transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`;

  return (
    <article ref={ref} className={`${animationClass} flex flex-col gap-2 md:gap-8 w-full md:items-start ${layoutClass} ${moduleClassName}`}>
      <div
        ref={nearRef}
        className="w-full h-80 md:w-1/2 relative rounded-2xl overflow-hidden">
        {mediaType === 'image' ? (
            <Image
              src={src}
              alt={alt}
              fill
              quality={100}
              sizes="100vw"
              loading='lazy'
              className="object-cover"
              style={{ objectFit: 'cover' }}
            />
        ) : (
          <video
            ref={mediaRef}
            src={src}
            preload={isNear ? 'auto' : 'none'}
            muted
            loop
            playsInline
            autoPlay={inView}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
      </div>
      <div className="w-full md:w-1/2 py-4 px-2">
        <h2 className="text-xl font-bold title-color">{title}</h2>
        <p className="text-lg mt-4">{description}</p>
      </div>
    </article>
  );
};

export default FeatureList;
