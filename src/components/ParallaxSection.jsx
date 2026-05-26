import React, { useEffect, useRef, useState, useCallback } from 'react';

/**
 * ParallaxSection Component
 * Creates smooth scroll-based parallax effects
 *
 * Props:
 * - speed: 0-1, controls parallax intensity (lower = slower/subtler)
 * - direction: 'vertical' | 'horizontal' | 'both'
 * - offset: Starting offset in pixels
 * - disabled: Force disable parallax
 * - disableOnMobile: Auto-disable on mobile devices (default: true)
 * - scale: Enable scale transform on scroll
 * - opacity: Enable opacity change on scroll
 * - className: Additional CSS classes
 * - style: Additional inline styles
 * - children: Content to render
 */
const ParallaxSection = ({
  children,
  speed = 0.5,
  direction = 'vertical',
  offset = 0,
  disabled = false,
  disableOnMobile = true,
  scale = false,
  opacity = false,
  className = '',
  style = {},
  ...props
}) => {
  const elementRef = useRef(null);
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1, opacity: 1 });
  const [isMobile, setIsMobile] = useState(false);
  const rafRef = useRef(null);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Parallax scroll handler
  const handleScroll = useCallback(() => {
    if (!elementRef.current) return;

    const rect = elementRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const elementCenter = rect.top + rect.height / 2;

    // Calculate how far the element is from the center of the viewport
    // Value ranges from -1 (top of viewport) to 1 (bottom of viewport)
    const viewportProgress = (elementCenter - windowHeight / 2) / (windowHeight / 2);

    // Calculate parallax offset
    const parallaxOffset = viewportProgress * speed * 100 + offset;

    let newTransform = { x: 0, y: 0, scale: 1, opacity: 1 };

    // Apply directional transform
    if (direction === 'vertical' || direction === 'both') {
      newTransform.y = parallaxOffset;
    }
    if (direction === 'horizontal' || direction === 'both') {
      newTransform.x = parallaxOffset * 0.5;
    }

    // Apply scale if enabled
    if (scale) {
      const scaleValue = 1 + Math.abs(viewportProgress) * 0.05 * speed;
      newTransform.scale = Math.min(scaleValue, 1.1);
    }

    // Apply opacity if enabled
    if (opacity) {
      const opacityValue = 1 - Math.abs(viewportProgress) * 0.3;
      newTransform.opacity = Math.max(opacityValue, 0.6);
    }

    setTransform(newTransform);
  }, [speed, direction, offset, scale, opacity]);

  // Set up scroll listener with RAF for performance
  useEffect(() => {
    if (disabled || (disableOnMobile && isMobile)) return;

    const onScroll = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      rafRef.current = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafRef.current = requestAnimationFrame(handleScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [handleScroll, disabled, disableOnMobile, isMobile]);

  // Build transform style
  const isParallaxActive = !disabled && !(disableOnMobile && isMobile);

  const transformStyle = isParallaxActive
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0) scale(${transform.scale})`,
        opacity: transform.opacity,
        willChange: 'transform, opacity',
      }
    : {};

  return (
    <div
      ref={elementRef}
      className={`parallax-section ${className}`}
      style={{
        ...style,
        ...transformStyle,
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export default ParallaxSection;
