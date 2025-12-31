import React from 'react';
import { Button } from '@/components/ui/button';
import { useMagneticEffect, useRipple } from '../hooks/usePremiumEffects';

/**
 * Premium Button with magnetic and ripple effects
 * Enhances standard Button with premium interactions
 */
const PremiumButton = ({
  children,
  magnetic = false,
  ripple = true,
  variant = 'default',
  className = '',
  ...props
}) => {
  const magneticRef = magnetic ? useMagneticEffect(0.3) : null;
  const rippleRef = ripple ? useRipple() : null;

  // Combine refs
  const combinedRef = (el) => {
    if (magneticRef && typeof magneticRef === 'function') {
      magneticRef(el);
    } else if (magneticRef && magneticRef.current !== undefined) {
      magneticRef.current = el;
    }

    if (rippleRef && typeof rippleRef === 'function') {
      rippleRef(el);
    } else if (rippleRef && rippleRef.current !== undefined) {
      rippleRef.current = el;
    }
  };

  const premiumClasses = `
    btn-premium
    ${magnetic ? 'magnetic-button' : ''}
    ${ripple ? 'ripple-container' : ''}
    hover-lift-subtle
    smooth-transition
    ${className}
  `.trim();

  return (
    <Button
      ref={magnetic || ripple ? combinedRef : null}
      variant={variant}
      className={premiumClasses}
      {...props}
    >
      {children}
    </Button>
  );
};

export default PremiumButton;
