import React from 'react';
import { Typography } from '../../atoms/Typography/Typography';

interface FormFieldProps {
  label: string;
  type?: 'text' | 'tel' | 'textarea';
  placeholder: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  name?: string;
  required?: boolean;
  maxLength?: number;
}

export const FormField: React.FC<FormFieldProps> = ({ 
  label, 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  name, 
  required,
  maxLength 
}) => {
  const inputClasses = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-[var(--color-secondary)] focus:ring-1 focus:ring-[var(--color-secondary)] outline-none transition-all";

  return (
    <div>
      <Typography variant="caption" className="text-[var(--color-secondary)] block mb-2">
        {label}
      </Typography>
      {type === 'textarea' ? (
        <textarea 
          className={inputClasses} 
          placeholder={placeholder} 
          rows={4} 
          value={value} 
          onChange={onChange} 
          name={name}
          required={required}
          maxLength={maxLength}
        />
      ) : (
        <input 
          className={inputClasses} 
          placeholder={placeholder} 
          type={type} 
          value={value} 
          onChange={onChange} 
          name={name}
          required={required}
          maxLength={maxLength}
        />
      )}
    </div>
  );
};
