import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface SectionProps extends HTMLMotionProps<'section'> {
  children: React.ReactNode;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({ children, className = '', id, ...props }) => {
  return (
    <motion.section 
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`px-[var(--spacing-margin-mobile)] md:px-8 lg:px-12 mb-[var(--spacing-section-padding-sm)] md:mb-[var(--spacing-section-padding-lg)] ${className}`}
      {...props}
    >
      {children}
    </motion.section>
  );
};
