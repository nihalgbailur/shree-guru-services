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
  const magneticRef = useMagneticEffect(0.3);
  const rippleRef = useRipple();

  const activeRef = magnetic ? magneticRef : ripple ? rippleRef : null;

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
      ref={activeRef}
      variant={variant}
      className={premiumClasses}
      {...props}
    >
      {children}
    </Button>
  );
};

export default PremiumButton;
