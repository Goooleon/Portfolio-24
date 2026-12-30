'use client'

import React from 'react';
import { useInView } from 'react-intersection-observer';

type AnimatedWrapperProps = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: 'div' | 'section' | 'article';
  threshold?: number; // How much of the element must be visible before it appears
};

// Fades its content in and up, once, when it first scrolls into view.
const AnimatedWrapper: React.FC<AnimatedWrapperProps> = ({
  children,
  className = '',
  style,
  as: Tag = 'div',
  threshold = 0.1,
}) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold });

  return (
    <Tag
      ref={ref}
      style={style}
      className={`transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
    >
      {children}
    </Tag>
  );
};

export default AnimatedWrapper;
