import React, { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'white';
  fullWidth?: boolean;
  as?: React.ElementType;
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  as,
  href,
  ...props 
}) => {
  const baseClasses = 'font-bold flex items-center justify-center gap-2 active-scale transition-all min-h-[44px] px-8 py-3 rounded-xl cursor-pointer';
  const widthClasses = fullWidth ? 'w-full' : '';
  
  const variantClasses = {
    primary: 'bg-[var(--color-secondary)] text-[var(--color-on-secondary)] shadow-xl shadow-[var(--color-secondary)]/20 hover:bg-[var(--color-secondary)]/90',
    outline: 'border-2 border-[var(--color-secondary)] text-[var(--color-secondary)] hover:bg-[var(--color-secondary)]/10',
    white: 'border-2 border-white/20 text-white hover:bg-white/10',
    ghost: 'text-[var(--color-secondary)] hover:bg-[var(--color-secondary)]/10 border-2 border-transparent'
  };

  const Component = as || (href ? 'a' : 'button');
  const additionalProps = href ? { href } : {};

  return (
    <Component 
      className={`${baseClasses} ${widthClasses} ${variantClasses[variant]} ${className}`}
      {...additionalProps}
      {...props}
    >
      {children}
    </Component>
  );
};
