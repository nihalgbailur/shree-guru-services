import React from 'react';
import '../styles/GlassCard.css';

/**
 * GlassCard Component
 * Composable glassmorphism card with variant system
 *
 * Props:
 * - variant: 'subtle' | 'default' | 'strong' | 'intense' (background intensity)
 * - blur: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' (backdrop blur level)
 * - border: 'none' | 'subtle' | 'default' | 'strong' | 'accent' | 'gradient'
 * - padding: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
 * - radius: 'sm' | 'md' | 'lg' | 'xl' | 'full'
 * - hover: boolean (enable hover lift effect)
 * - glow: boolean (enable glow effect on hover)
 * - interactive: boolean (enable click/tap states)
 * - tinted: boolean (add color tint to glass)
 * - dark: boolean (use dark glass variant)
 * - className: string (additional CSS classes)
 * - style: object (additional inline styles)
 * - onClick: function (click handler)
 * - children: ReactNode
 */
const GlassCard = ({
  children,
  variant = 'default',
  blur = 'md',
  border = 'default',
  padding = 'lg',
  radius = 'lg',
  hover = false,
  glow = false,
  interactive = false,
  tinted = false,
  dark = false,
  className = '',
  style = {},
  onClick,
  ...props
}) => {
  // Build class names
  const classNames = [
    'glass-card',
    `glass-card--${variant}`,
    `glass-card--blur-${blur}`,
    `glass-card--border-${border}`,
    `glass-card--padding-${padding}`,
    radius !== 'lg' && `glass-card--radius-${radius}`,
    hover && 'glass-card--hover',
    glow && 'glass-card--glow',
    interactive && 'glass-card--interactive',
    tinted && 'glass-card--tinted',
    dark && 'glass-card--dark',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classNames}
      style={style}
      onClick={onClick}
      role={interactive || onClick ? 'button' : undefined}
      tabIndex={interactive || onClick ? 0 : undefined}
      onKeyDown={
        interactive || onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick?.(e);
              }
            }
          : undefined
      }
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
