# Premium UI/UX Effects Implementation Guide

## Overview

This guide documents all premium effects and animations implemented in your application. These effects are performance-optimized using GPU acceleration and follow modern web standards for the best user experience.

## Table of Contents

1. [Animation Classes](#animation-classes)
2. [Micro-Interactions](#micro-interactions)
3. [React Hooks](#react-hooks)
4. [Components](#components)
5. [Performance Optimization](#performance-optimization)
6. [Usage Examples](#usage-examples)

---

## Animation Classes

### Floating Animations

Add subtle floating motion to elements:

```jsx
<div className="animate-float-gentle">
  {/* Gentle floating motion (3s duration) */}
</div>

<div className="animate-float-slow">
  {/* Slower floating with rotation (6s duration) */}
</div>

<div className="animate-float-card">
  {/* Card-specific floating (4s duration) */}
</div>
```

### Shimmer Effects

Create premium shine and shimmer effects:

```jsx
<div className="shimmer-effect">
  {/* Adds horizontal shimmer overlay */}
</div>

<div className="shimmer-bg">
  {/* Animated shimmer background */}
</div>

<span className="text-shimmer">Premium Text</span>
```

### Glow Effects

Add glowing borders and shadows:

```jsx
<div className="glow-effect">
  {/* Pulsing glow effect */}
</div>

<div className="glow-border">
  {/* Animated border glow */}
</div>
```

### Gradient Animations

Animated gradient backgrounds:

```jsx
<div className="gradient-animated" style={{
  background: 'linear-gradient(90deg, #667eea, #764ba2)'
}}>
  {/* Shifts gradient position */}
</div>

<div className="gradient-rotate" style={{
  background: 'linear-gradient(45deg, #667eea, #764ba2, #f093fb, #4facfe)'
}}>
  {/* Rotates through gradient */}
</div>
```

### Hover Effects

Interactive hover states:

```jsx
<div className="hover-lift">
  {/* Lifts 8px on hover with shadow */}
</div>

<div className="hover-lift-subtle">
  {/* Lifts 4px on hover */}
</div>

<div className="hover-scale">
  {/* Scales to 1.05 with bounce */}
</div>

<div className="hover-scale-subtle">
  {/* Scales to 1.02 */}
</div>
```

### Slide In Animations

Entrance animations from different directions:

```jsx
<div className="animate-slide-in-right">
  {/* Slides in from right */}
</div>

<div className="animate-slide-in-left">
  {/* Slides in from left */}
</div>

<div className="animate-slide-in-bottom">
  {/* Slides in from bottom */}
</div>

<div className="animate-slide-in-top">
  {/* Slides in from top */}
</div>
```

### Fade Animations

```jsx
<div className="animate-fade-in">
  {/* Simple fade in */}
</div>

<div className="animate-fade-in-scale">
  {/* Fade in with scale */}
</div>
```

### Rotation Animations

```jsx
<div className="animate-rotate-slow">
  {/* Slow 360° rotation (20s) */}
</div>

<div className="animate-rotate-reverse">
  {/* Reverse rotation (15s) */}
</div>
```

### Pulse Animations

```jsx
<div className="animate-pulse-scale">
  {/* Pulsing scale effect */}
</div>

<div className="animate-pulse-glow">
  {/* Expanding glow effect */}
</div>
```

### Stagger Animations

Cascading animations for lists:

```jsx
<div className="container">
  <div className="stagger-item">Item 1</div>
  <div className="stagger-item">Item 2</div>
  <div className="stagger-item">Item 3</div>
  {/* Each item animates with increasing delay */}
</div>
```

---

## Micro-Interactions

### Premium Buttons

```jsx
<button className="btn-premium">
  {/* Shimmer effect on hover */}
  Click Me
</button>

<button className="magnetic-button">
  {/* Magnetic attraction effect */}
  Hover Me
</button>

<button className="ripple-container">
  {/* Material ripple on click */}
  Press Me
</button>
```

### Premium Cards

```jsx
<div className="card-premium">
  {/* Enhanced hover with gradient overlay */}
</div>

<div className="card-tilt">
  {/* 3D tilt effect on mouse move */}
  <div className="card-tilt-content">
    {/* Content appears lifted */}
  </div>
</div>
```

### Glass Morphism

```jsx
<div className="glass-morph-premium">
  {/* Enhanced glassmorphism with premium styling */}
</div>

<div className="glass-premium">
  {/* Hover-reactive glass effect */}
</div>
```

### Badge Effects

```jsx
<span className="badge-premium">
  {/* Shimmer on hover */}
  New
</span>

<span className="badge-pulse">
  {/* Pulsing animation */}
  Live
</span>
```

### Input Effects

```jsx
<input className="input-premium" />
{/* Gradient border on focus */}
```

### Icon Animations

```jsx
<div className="icon-hover-rotate">
  {/* 360° rotation on hover */}
  <Icon />
</div>

<div className="icon-hover-bounce">
  {/* Bounce on hover */}
  <Icon />
</div>

<div className="icon-hover-shake">
  {/* Shake on hover */}
  <Icon />
</div>
```

### Loading States

```jsx
<div className="skeleton-premium">
  {/* Animated skeleton loader */}
</div>

<div className="loading-dots">
  <span></span>
  <span></span>
  <span></span>
</div>
```

### Progress Bars

```jsx
<div className="progress-bar-premium">
  <div className="progress-bar-fill" style={{ width: '60%' }}>
    {/* Animated shimmer effect */}
  </div>
</div>
```

### Gradient Borders

```jsx
<div className="gradient-border">
  {/* Static gradient border */}
</div>

<div className="gradient-border-animated">
  {/* Rotating gradient border */}
</div>
```

---

## React Hooks

### useScrollReveal

Trigger animations when elements enter viewport:

```jsx
import { useScrollReveal } from '../hooks/usePremiumEffects';

function MyComponent() {
  const { elementRef, isRevealed } = useScrollReveal({
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px',
    once: true // Only animate once
  });

  return (
    <div
      ref={elementRef}
      className={isRevealed ? 'animate-slide-in-bottom' : 'opacity-0'}
    >
      Content
    </div>
  );
}
```

### useMagneticEffect

Create magnetic button attraction:

```jsx
import { useMagneticEffect } from '../hooks/usePremiumEffects';

function MagneticButton() {
  const magneticRef = useMagneticEffect(0.3); // strength

  return (
    <button ref={magneticRef}>
      Hover me
    </button>
  );
}
```

### useParallax

Add parallax scrolling effect:

```jsx
import { useParallax } from '../hooks/usePremiumEffects';

function ParallaxElement() {
  const parallaxRef = useParallax(0.5); // speed

  return (
    <div ref={parallaxRef}>
      Parallax content
    </div>
  );
}
```

### useTiltEffect

3D tilt on mouse movement:

```jsx
import { useTiltEffect } from '../hooks/usePremiumEffects';

function TiltCard() {
  const tiltRef = useTiltEffect(10); // max tilt in degrees

  return (
    <div ref={tiltRef}>
      Card content
    </div>
  );
}
```

### useScrollProgress

Track page scroll progress:

```jsx
import { useScrollProgress } from '../hooks/usePremiumEffects';

function ProgressBar() {
  const progress = useScrollProgress();

  return (
    <div style={{ width: `${progress}%` }}>
      {Math.round(progress)}%
    </div>
  );
}
```

### useRipple

Material design ripple effect:

```jsx
import { useRipple } from '../hooks/usePremiumEffects';

function RippleButton() {
  const rippleRef = useRipple();

  return (
    <button ref={rippleRef}>
      Click me
    </button>
  );
}
```

### useHoverGlow

Cursor-following glow effect:

```jsx
import { useHoverGlow } from '../hooks/usePremiumEffects';

function GlowCard() {
  const glowRef = useHoverGlow('rgba(59, 130, 246, 0.5)');

  return (
    <div ref={glowRef}>
      Card with glow
    </div>
  );
}
```

### useStagger

Stagger animations for children:

```jsx
import { useStagger } from '../hooks/usePremiumEffects';

function StaggerList() {
  const staggerRef = useStagger(100); // delay in ms

  return (
    <div ref={staggerRef}>
      <div>Item 1</div>
      <div>Item 2</div>
      <div>Item 3</div>
    </div>
  );
}
```

### useScrollDirection

Detect scroll direction:

```jsx
import { useScrollDirection } from '../hooks/usePremiumEffects';

function Header() {
  const scrollDirection = useScrollDirection();

  return (
    <header className={scrollDirection === 'down' ? 'hidden' : 'visible'}>
      Navigation
    </header>
  );
}
```

### useMousePosition

Track mouse position:

```jsx
import { useMousePosition } from '../hooks/usePremiumEffects';

function Cursor() {
  const { x, y } = useMousePosition();

  return (
    <div style={{ left: x, top: y }}>
      Custom cursor
    </div>
  );
}
```

### useSmoothScroll

Smooth scroll to elements:

```jsx
import { useSmoothScroll } from '../hooks/usePremiumEffects';

function Navigation() {
  const scrollTo = useSmoothScroll();

  return (
    <button onClick={() => scrollTo('section-id', 100)}>
      Scroll to section
    </button>
  );
}
```

---

## Components

### ScrollProgressBar

Displays page scroll progress:

```jsx
import ScrollProgressBar from './components/ScrollProgressBar';

<ScrollProgressBar />
```

### PremiumButton

Enhanced button with premium effects:

```jsx
import PremiumButton from './components/PremiumButton';

<PremiumButton
  magnetic={true}
  ripple={true}
  variant="glass-primary"
>
  Click Me
</PremiumButton>
```

---

## Performance Optimization

### GPU Acceleration

All animations use GPU-accelerated properties (transform, opacity):

```jsx
<div className="gpu-accelerated">
  {/* Optimized for performance */}
</div>
```

### Will-Change

Hint browser about upcoming animations:

```jsx
<div className="will-change-transform">
  {/* Browser prepares for transform */}
</div>

<div className="will-change-opacity">
  {/* Browser prepares for opacity change */}
</div>
```

### Reduced Motion

Respects user's motion preferences:

```css
@media (prefers-reduced-motion: reduce) {
  /* All animations are disabled */
}
```

### Passive Event Listeners

Scroll listeners use passive mode for better performance:

```jsx
window.addEventListener('scroll', handler, { passive: true });
```

---

## Usage Examples

### Premium Card with Multiple Effects

```jsx
import { useScrollReveal, useTiltEffect } from '../hooks/usePremiumEffects';

function ProductCard() {
  const { elementRef, isRevealed } = useScrollReveal();
  const tiltRef = useTiltEffect(8);

  const setRefs = (el) => {
    elementRef.current = el;
    tiltRef.current = el;
  };

  return (
    <div
      ref={setRefs}
      className={`
        card-premium
        card-tilt
        glass-morph-premium
        shimmer-effect
        gpu-accelerated
        ${isRevealed ? 'animate-fade-in-scale' : 'opacity-0'}
      `}
    >
      <div className="card-tilt-content">
        <h3 className="text-shimmer">Premium Product</h3>
        <p>Amazing features</p>
        <button className="btn-premium ripple-container hover-lift">
          Buy Now
        </button>
      </div>
    </div>
  );
}
```

### Animated List

```jsx
import { useScrollReveal, useStagger } from '../hooks/usePremiumEffects';

function FeatureList() {
  const { elementRef, isRevealed } = useScrollReveal();
  const staggerRef = useStagger(150);

  const setRefs = (el) => {
    elementRef.current = el;
    staggerRef.current = el;
  };

  return (
    <div ref={setRefs}>
      {features.map((feature, index) => (
        <div
          key={index}
          className={`
            stagger-item
            hover-lift-subtle
            glass-premium
          `}
        >
          <div className="icon-hover-bounce">
            {feature.icon}
          </div>
          <h4>{feature.title}</h4>
          <p>{feature.description}</p>
        </div>
      ))}
    </div>
  );
}
```

### Hero Section with Parallax

```jsx
import { useParallax } from '../hooks/usePremiumEffects';

function Hero() {
  const bgRef = useParallax(0.5);
  const contentRef = useParallax(0.2);

  return (
    <section className="hero">
      <div ref={bgRef} className="hero-bg animate-float-slow">
        {/* Background elements */}
      </div>
      <div ref={contentRef} className="hero-content">
        <h1 className="text-shimmer animate-slide-in-bottom">
          Welcome
        </h1>
        <button className="btn-premium magnetic-button ripple-container">
          Get Started
        </button>
      </div>
    </section>
  );
}
```

---

## Best Practices

1. **Use GPU-accelerated properties**: Stick to `transform` and `opacity` for animations
2. **Avoid layout thrashing**: Don't animate `width`, `height`, `margin`, etc.
3. **Respect user preferences**: Always support `prefers-reduced-motion`
4. **Progressive enhancement**: Ensure core functionality works without animations
5. **Performance budgets**: Monitor Core Web Vitals (LCP, FID, CLS)
6. **Lazy load effects**: Only apply heavy effects to visible elements
7. **Debounce scroll handlers**: Use passive listeners and throttle when needed

---

## Browser Support

All effects support modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

Graceful degradation for older browsers.

---

## Performance Metrics

Target metrics for optimal performance:
- **LCP (Largest Contentful Paint)**: < 2.5s
- **FID (First Input Delay)**: < 100ms
- **CLS (Cumulative Layout Shift)**: < 0.1
- **Animation FPS**: 60fps constant

All animations are optimized to maintain these targets.
