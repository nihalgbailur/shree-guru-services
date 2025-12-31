import React from 'react';
import { useScrollProgress } from '../hooks/usePremiumEffects';

/**
 * Premium scroll progress indicator
 * Shows reading progress with animated gradient
 */
const ScrollProgressBar = () => {
  const progress = useScrollProgress();

  return (
    <div
      className="scroll-indicator"
      style={{
        transform: `scaleX(${progress / 100})`,
        transition: 'transform 0.1s ease-out'
      }}
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-label="Page scroll progress"
    />
  );
};

export default ScrollProgressBar;
