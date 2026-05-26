import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import './ParallaxBackground.css';

/**
 * Enhanced ParallaxBackground Component
 * Creates organic, theme-aware aurora background effects
 *
 * Props:
 * - theme: 'light' | 'dark' (auto-detected from data-theme attribute)
 * - intensity: Overall effect intensity (0-1, default: 1)
 * - speed: Animation speed multiplier (default: 1)
 * - disableOnMobile: Disable parallax on mobile (default: true)
 * - enableMouseTrack: Enable mouse tracking (default: true)
 * - enableBreathing: Enable breathing/pulsing effect (default: true)
 */

// Theme-aware color palettes
const colorPalettes = {
  light: {
    primary: { r: 0, g: 210, b: 255, a: 0.35 },      // Cyan
    secondary: { r: 58, g: 123, b: 213, a: 0.3 },    // Blue
    tertiary: { r: 147, g: 112, b: 219, a: 0.25 },   // Purple (warmer)
    accent: { r: 255, g: 154, b: 158, a: 0.2 },      // Warm pink
    highlight: { r: 255, g: 206, b: 86, a: 0.15 },   // Warm yellow
  },
  dark: {
    primary: { r: 0, g: 180, b: 255, a: 0.4 },       // Deep cyan
    secondary: { r: 88, g: 86, b: 214, a: 0.35 },    // Indigo
    tertiary: { r: 147, g: 51, b: 234, a: 0.3 },     // Vivid purple
    accent: { r: 236, g: 72, b: 153, a: 0.25 },      // Magenta
    highlight: { r: 34, g: 211, b: 238, a: 0.2 },    // Teal
  }
};

// Generate organic blob configurations
const generateBlobs = (theme) => {
  const colors = colorPalettes[theme];

  return [
    {
      id: 'blob-primary',
      color: colors.primary,
      size: { min: 500, max: 700 },
      position: { x: 15, y: 20 },
      speed: 0.08,
      animationClass: 'aurora-drift-1',
      blurAmount: 80,
    },
    {
      id: 'blob-secondary',
      color: colors.secondary,
      size: { min: 450, max: 600 },
      position: { x: 70, y: 50 },
      speed: 0.12,
      animationClass: 'aurora-drift-2',
      blurAmount: 70,
    },
    {
      id: 'blob-tertiary',
      color: colors.tertiary,
      size: { min: 400, max: 550 },
      position: { x: 80, y: 15 },
      speed: 0.1,
      animationClass: 'aurora-drift-3',
      blurAmount: 90,
    },
    {
      id: 'blob-accent',
      color: colors.accent,
      size: { min: 350, max: 500 },
      position: { x: 25, y: 70 },
      speed: 0.15,
      animationClass: 'aurora-drift-4',
      blurAmount: 85,
    },
    {
      id: 'blob-highlight',
      color: colors.highlight,
      size: { min: 300, max: 450 },
      position: { x: 50, y: 40 },
      speed: 0.06,
      animationClass: 'aurora-drift-5',
      blurAmount: 100,
    },
  ];
};

const ParallaxBackground = ({
  intensity = 1,
  speed = 1,
  disableOnMobile = true,
  enableMouseTrack = true,
  enableBreathing = true,
}) => {
  const containerRef = useRef(null);
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [theme, setTheme] = useState('light');
  const [breatheScale, setBreatheScale] = useState(1);
  const rafRef = useRef(null);
  const breatheRef = useRef(null);

  // Detect theme from document
  useEffect(() => {
    const detectTheme = () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      setTheme(currentTheme);
    };

    detectTheme();

    // Watch for theme changes
    const observer = new MutationObserver(detectTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme']
    });

    return () => observer.disconnect();
  }, []);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Breathing animation
  useEffect(() => {
    if (!enableBreathing || (disableOnMobile && isMobile)) return;

    let startTime = Date.now();

    const breathe = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      // Organic breathing using multiple sine waves
      const scale = 1 +
        Math.sin(elapsed * 0.5) * 0.02 +
        Math.sin(elapsed * 0.3) * 0.015 +
        Math.sin(elapsed * 0.7) * 0.01;
      setBreatheScale(scale);
      breatheRef.current = requestAnimationFrame(breathe);
    };

    breatheRef.current = requestAnimationFrame(breathe);

    return () => {
      if (breatheRef.current) {
        cancelAnimationFrame(breatheRef.current);
      }
    };
  }, [enableBreathing, disableOnMobile, isMobile]);

  // Scroll handler with smooth damping
  const handleScroll = useCallback(() => {
    setScrollY(prev => {
      const target = window.pageYOffset;
      return prev + (target - prev) * 0.1; // Smooth damping
    });
  }, []);

  // Mouse move handler with smooth tracking
  const handleMouseMove = useCallback((e) => {
    if (!enableMouseTrack || isMobile) return;

    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    setMousePos(prev => ({
      x: prev.x + (x - prev.x) * 0.08, // Smooth interpolation
      y: prev.y + (y - prev.y) * 0.08,
    }));
  }, [enableMouseTrack, isMobile]);

  // Animation loop
  useEffect(() => {
    if (disableOnMobile && isMobile) return;

    const animate = () => {
      handleScroll();
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [handleScroll, handleMouseMove, disableOnMobile, isMobile]);

  // Generate blobs based on theme
  const blobs = useMemo(() => generateBlobs(theme), [theme]);
  const particleStyles = useMemo(() => (
    Array.from({ length: 20 }, (_, i) => {
      const seed = (i + 1) * 17;
      return {
        '--particle-x': `${(seed * 13) % 100}%`,
        '--particle-y': `${(seed * 29) % 100}%`,
        '--particle-delay': `${(seed % 10)}s`,
        '--particle-duration': `${15 + (seed % 20)}s`,
        '--particle-size': `${2 + (seed % 3)}px`,
        '--particle-opacity': 0.1 + ((seed % 20) / 100),
      };
    })
  ), []);

  const isActive = !disableOnMobile || !isMobile;

  // Convert color object to rgba string
  const toRgba = (color, alphaMultiplier = 1) => {
    return `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a * alphaMultiplier * intensity})`;
  };

  return (
    <div
      ref={containerRef}
      className={`aurora-background aurora-background--${theme}`}
    >
      {/* Gradient base layer */}
      <div className="aurora-base-gradient" />

      {/* Aurora blobs */}
      <div className="aurora-blobs-container">
        {blobs.map((blob, index) => {
          const scrollOffset = isActive ? scrollY * blob.speed * intensity : 0;
          const mouseOffsetX = isActive ? mousePos.x * 30 * blob.speed : 0;
          const mouseOffsetY = isActive ? mousePos.y * 30 * blob.speed : 0;
          const currentSize = blob.size.min + (blob.size.max - blob.size.min) * breatheScale;

          return (
            <div
              key={blob.id}
              className={`aurora-blob ${blob.animationClass}`}
              style={{
                '--blob-color': toRgba(blob.color),
                '--blob-color-inner': toRgba(blob.color, 1.5),
                '--blob-size': `${currentSize}px`,
                '--blob-blur': `${blob.blurAmount}px`,
                '--blob-x': `${blob.position.x}%`,
                '--blob-y': `${blob.position.y}%`,
                '--animation-speed': `${(25 + index * 5) / speed}s`,
                transform: `translate3d(${mouseOffsetX}px, ${scrollOffset + mouseOffsetY}px, 0)`,
              }}
            />
          );
        })}
      </div>

      {/* Organic flowing lines */}
      <div className="aurora-flow-lines">
        <svg className="aurora-flow-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="flowGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={toRgba(colorPalettes[theme].primary, 0.3)} />
              <stop offset="50%" stopColor={toRgba(colorPalettes[theme].secondary, 0.2)} />
              <stop offset="100%" stopColor={toRgba(colorPalettes[theme].tertiary, 0.1)} />
            </linearGradient>
            <linearGradient id="flowGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={toRgba(colorPalettes[theme].accent, 0.2)} />
              <stop offset="100%" stopColor={toRgba(colorPalettes[theme].highlight, 0.1)} />
            </linearGradient>
          </defs>
          <path
            className="aurora-flow-path aurora-flow-path-1"
            d="M0,50 Q25,30 50,50 T100,50"
            stroke="url(#flowGradient1)"
            strokeWidth="0.5"
            fill="none"
          />
          <path
            className="aurora-flow-path aurora-flow-path-2"
            d="M0,60 Q30,40 60,60 T100,55"
            stroke="url(#flowGradient2)"
            strokeWidth="0.3"
            fill="none"
          />
        </svg>
      </div>

      {/* Subtle particle field */}
      <div className="aurora-particles">
        {particleStyles.map((style, i) => (
          <div
            key={i}
            className="aurora-particle"
            style={style}
          />
        ))}
      </div>

      {/* Noise texture overlay */}
      <div className="aurora-noise" />

      {/* Vignette effect */}
      <div className="aurora-vignette" />

      {/* Top/bottom gradient fade */}
      <div className="aurora-edge-fade aurora-edge-fade--top" />
      <div className="aurora-edge-fade aurora-edge-fade--bottom" />
    </div>
  );
};

export default ParallaxBackground;
