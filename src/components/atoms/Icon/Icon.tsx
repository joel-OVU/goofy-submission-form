import * as LucideIcons from 'lucide-react';
import React from 'react';

type IconName = keyof typeof LucideIcons;

interface IconProps {
  name: string;
  className?: string;
  size?: number | string;
}

export const Icon: React.FC<IconProps> = ({ name, className, size }) => {
  const toPascalCase = (str: string) =>
    str.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('');
  
  const iconName = toPascalCase(name) as IconName;
  const LucideIcon = LucideIcons[iconName] as React.FC<LucideIcons.LucideProps>;

  if (!LucideIcon) {
    return <span className={className}>?</span>;
  }

  return <LucideIcon className={className} size={size} />;
};
