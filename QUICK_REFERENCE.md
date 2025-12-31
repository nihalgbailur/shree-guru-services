# Premium Effects Quick Reference

## Most Common Premium Classes

### Buttons
```jsx
// Basic premium button
<button className="btn-premium ripple-container hover-lift-subtle">

// Magnetic button (with hook)
<button ref={useMagneticEffect()}>

// WhatsApp-style action button
<button className="btn-premium ripple-container hover-lift-subtle bg-green-500">
```

### Cards
```jsx
// Premium card with all effects
<div className="card-premium glass-morph-premium gpu-accelerated hover-lift">

// Card with shimmer
<div className="card-premium shimmer-effect">

// 3D tilt card (with hook)
<div ref={useTiltEffect(10)}>
```

### Icons
```jsx
// Rotating on hover
<div className="icon-hover-rotate">

// Bouncing on hover
<div className="icon-hover-bounce">

// Floating animation
<div className="animate-float-gentle">
```

### Badges
```jsx
// Pulsing badge
<span className="badge-pulse">

// Premium badge with shimmer
<span className="badge-premium">

// Glowing badge
<span className="glow-effect">
```

### Text Effects
```jsx
// Shimmering text
<h1 className="text-shimmer">

// Gradient text
<h1 style={{ background: 'linear-gradient(90deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
```

### Scroll Animations
```jsx
// Scroll-triggered reveal
const { elementRef, isRevealed } = useScrollReveal();
<div ref={elementRef} className={isRevealed ? 'animate-slide-in-bottom' : 'opacity-0'}>

// Staggered list items
<div className="stagger-item">
```

### Glass Effects
```jsx
// Enhanced glassmorphism
<div className="glass-morph-premium">

// Reactive glass
<div className="glass-premium">
```

## Common Combinations

### Hero Section
```jsx
<section className="animate-fade-in-scale">
  <h1 className="text-shimmer animate-slide-in-top">Hero Title</h1>
  <button className="btn-premium magnetic-button ripple-container hover-lift">
    CTA Button
  </button>
</section>
```

### Product Card
```jsx
<Link to="/product">
  <div className="card-premium glass-morph-premium hover-lift gpu-accelerated animate-slide-in-bottom">
    <div className="icon-hover-rotate animate-float-gentle">
      <Icon />
    </div>
    <h3>Product Name</h3>
    <button className="btn-premium ripple-container">Buy Now</button>
  </div>
</Link>
```

### Service Item
```jsx
<div className="hover-lift-subtle ripple-container stagger-item glass-premium">
  <div className="icon-hover-bounce">
    <ServiceIcon />
  </div>
  <span className="badge-pulse">New</span>
</div>
```

### Progress Indicator
```jsx
<div className="progress-bar-premium">
  <div className="progress-bar-fill" style={{ width: '75%' }} />
</div>
```

## Performance Tips

1. Add `gpu-accelerated` to animated elements
2. Use `will-change-transform` for elements about to animate
3. Combine multiple hooks using ref callbacks
4. Use `opacity-0` initially for scroll-reveal elements
5. Apply `smooth-transition` for subtle interactions

## Accessibility

All effects respect `prefers-reduced-motion`:
```css
@media (prefers-reduced-motion: reduce) {
  /* Animations disabled automatically */
}
```

## File Locations

- **Animations CSS**: `/src/styles/premium-animations.css`
- **Effects CSS**: `/src/styles/premium-effects.css`
- **Hooks**: `/src/hooks/usePremiumEffects.jsx`
- **Components**: `/src/components/PremiumButton.jsx`, `/src/components/ScrollProgressBar.jsx`
