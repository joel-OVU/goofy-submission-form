import { render, screen, fireEvent } from '@testing-library/react';
import { FormField } from './FormField';
import { describe, it, expect, vi } from 'vitest';

describe('FormField', () => {
  it('renders standard text input with label and placeholder', () => {
    render(<FormField label="First Name" placeholder="John" />);
    
    expect(screen.getByText('First Name')).toBeTruthy();
    const input = screen.getByPlaceholderText('John') as HTMLInputElement;
    expect(input).toBeTruthy();
    expect(input.tagName).toBe('INPUT');
    expect(input.type).toBe('text');
  });

  it('renders textarea when type is textarea', () => {
    render(<FormField label="Comments" type="textarea" placeholder="Add comments" />);
    
    const textarea = screen.getByPlaceholderText('Add comments') as HTMLTextAreaElement;
    expect(textarea).toBeTruthy();
    expect(textarea.tagName).toBe('TEXTAREA');
  });

  it('passes name, value, required, and maxLength attributes', () => {
    render(
      <FormField 
        label="Phone" 
        name="phone_field" 
        value="07123" 
        required 
        maxLength={15} 
        placeholder="000" 
      />
    );
    
    const input = screen.getByPlaceholderText('000') as HTMLInputElement;
    expect(input.name).toBe('phone_field');
    expect(input.value).toBe('07123');
    expect(input.required).toBe(true);
    expect(input.maxLength).toBe(15);
  });

  it('triggers onChange handler when user types', () => {
    const handleChange = vi.fn();
    render(<FormField label="Name" placeholder="Name" onChange={handleChange} />);
    
    const input = screen.getByPlaceholderText('Name');
    fireEvent.change(input, { target: { value: 'Joel' } });
    
    expect(handleChange).toHaveBeenCalledTimes(1);
  });
});
