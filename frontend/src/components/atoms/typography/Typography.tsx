import React from 'react';

export type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'small' | 'muted';
type TypographyElement = 'h1' | 'h2' | 'h3' | 'h4' | 'p';

interface TypographyProps {
  variant?: TypographyVariant;
  className?: string;
  children: React.ReactNode;
}

/**
 * Typography component for rendering text with semantic HTML elements and predefined styles.
 * Supports headings (h1-h4), body, small, and muted text variants with customizable className.
 */
export const Typography = ({ variant = 'body', className = '', children }: TypographyProps) => {
  const variantClasses = {
    h1: 'text-4xl font-bold tracking-tight',
    h2: 'text-3xl font-semibold tracking-tight',
    h3: 'text-2xl font-semibold',
    h4: 'text-xl font-semibold',
    body: 'text-base font-normal',
    small: 'text-sm font-normal',
    muted: 'text-sm text-muted-foreground',
  };

  const getElement = (variant: TypographyVariant): TypographyElement => {
    if (variant.startsWith('h')) return variant as TypographyElement;
    return 'p';
  };

  const Component = getElement(variant);

  return <Component className={`${variantClasses[variant]} ${className}`}>{children}</Component>;
};
