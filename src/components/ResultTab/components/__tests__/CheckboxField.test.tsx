import { fireEvent, render, screen } from '@testing-library/react';
import { describe, it, expect } from '@jest/globals';
import { FC } from 'react';
import { useForm } from 'react-hook-form';
import { getValidationRules } from '@/utils';
import { ResultFormData } from '@/components/ResultTab/ResultTab';
import { CheckboxField } from '@/components/ResultTab/components/CheckboxField';

type RegisteredCheckboxFieldProps = {
  label?: string;
  required?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  'aria-label'?: string;
};

const RegisteredCheckboxField: FC<RegisteredCheckboxFieldProps> = ({
  required,
  ...props
}) => {
  const { register } = useForm<ResultFormData>();

  return (
    <CheckboxField
      id="agree"
      register={register}
      validationRules={getValidationRules({ type: 'checkbox', required })}
      required={required}
      {...props}
    />
  );
};

describe('CheckboxField', () => {
  it('names the checkbox with the label from the JSON config', () => {
    render(<RegisteredCheckboxField label="Accept terms" />);

    expect(screen.getByLabelText('Accept terms')).toBe(
      screen.getByRole('checkbox')
    );
  });

  it('marks a required checkbox with the required mark and attribute', () => {
    render(<RegisteredCheckboxField label="Accept terms" required />);

    const checkbox = screen.getByRole<HTMLInputElement>('checkbox');
    expect(checkbox.required).toBe(true);
    expect(document.querySelector('label')?.textContent).toContain(
      '(required)'
    );
  });

  it('omits required when the checkbox is optional', () => {
    render(<RegisteredCheckboxField label="Accept terms" />);

    expect(screen.getByRole<HTMLInputElement>('checkbox').required).toBe(false);
  });

  it('pins the checkbox given checked in the JSON config', () => {
    render(<RegisteredCheckboxField label="Accept terms" checked />);

    const checkbox = screen.getByRole<HTMLInputElement>('checkbox');
    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(true);
  });

  it('ticks the checkbox given defaultChecked, and lets the user untick it', () => {
    render(<RegisteredCheckboxField label="Accept terms" defaultChecked />);

    const checkbox = screen.getByRole<HTMLInputElement>('checkbox');
    expect(checkbox.checked).toBe(true);

    fireEvent.click(checkbox);

    expect(checkbox.checked).toBe(false);
  });

  it('keeps the config aria-label on the input and renders no label element', () => {
    render(<RegisteredCheckboxField aria-label="Accept terms" />);

    expect(screen.getByRole('checkbox').getAttribute('aria-label')).toBe(
      'Accept terms'
    );
    expect(document.querySelectorAll('label')).toHaveLength(0);
  });
});
