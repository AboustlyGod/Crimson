"use client";

import React, { useRef, useEffect } from 'react';

interface ParallaxProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
}

const Parallax: React.FC<ParallaxProps> = ({
  children,
  speed = 0.1,
  className = '',
  style = {}
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable on very small screens if needed, but modern phones handle it well.
    let rafId: number;

    const handleScroll = () => {
      rafId = requestAnimationFrame(() => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const viewHeight = window.innerHeight;

        // Only animate if the element is roughly in view
        if (rect.bottom > -100 && rect.top < viewHeight + 100) {
          // For standard parallax (slower scroll), we want the element to move 
          // in the direction of the scroll (down) as we scroll down.
          // Calculate distance from the vertical center of the viewport
          const elementCenter = rect.top + rect.height / 2;
          const viewportCenter = viewHeight / 2;

          // distance is positive when element is above center (scrolled past), 
          // negative when below center (coming into view)
          const distanceFromCenter = viewportCenter - elementCenter;

          // Apply transform
          const offset = distanceFromCenter * speed;
          ref.current.style.transform = `translate3d(0, ${offset}px, 0)`;
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`} style={style}>
      {children}
    </div>
  );
};

export default Parallax;
