import React from 'react';

type Variant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'label' | 'caption';

interface TypographyProps {
  variant: Variant;
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

export const Typography: React.FC<TypographyProps> = ({ variant, children, className = '', as }) => {
  const variantStyles = {
    h1: 'font-serif text-3xl md:text-5xl font-bold leading-tight tracking-tight',
    h2: 'font-serif text-2xl md:text-4xl font-bold leading-snug',
    h3: 'font-serif text-xl md:text-2xl font-semibold leading-normal',
    h4: 'font-sans text-lg font-semibold',
    body: 'font-sans text-base leading-relaxed',
    label: 'font-sans text-sm font-semibold uppercase tracking-wider',
    caption: 'font-sans text-xs font-medium uppercase tracking-widest'
  };

  const Component = as || (['h1','h2','h3','h4'].includes(variant) ? variant : 'p');

  return (
    <Component className={`${variantStyles[variant]} ${className}`}>
      {children}
    </Component>
  );
};
