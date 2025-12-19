import { ButtonProps, ButtonSize, ButtonVariant } from '@/components/ui/Button/Button.types';
import { InputProps, InputSize } from '@/components/ui/Input';
import { LabelSize } from '@/components/ui/Label';
import { z } from 'zod';

export type FormItemType = 'text' | 'textarea' | 'number' | 'password' | 'email' | 'select' | 'checkbox' | 'radio';

export interface FormProps<T extends z.ZodType<any, any>> {
  children: React.ReactNode;
  schema: T;
  onSubmit: (data: z.infer<T>) => void;
  defaultValues?: Partial<z.infer<T>>;
  mode?: 'onChange' | 'onBlur' | 'onSubmit' | 'onTouched' | 'all';
}

export interface BaseFormItemProps {
  name: string;
  label?: string;
  placeholder?: string;
  type?: FormItemType;
  inputSize?: InputSize;
  labelSize?: LabelSize;
  required?: boolean;
  className?: string;
  description?: string;
}

export interface FormItemProps extends BaseFormItemProps, Omit<InputProps, 'hasError' | 'size'> {
  // Input-specific props
}

export interface FormFieldProps {
  name: string;
  label?: string;
  labelSize?: LabelSize;
  required?: boolean;
  description?: string;
  className?: string;
  children: React.ReactNode | ((field: {
    onChange: (...event: any[]) => void;
    onBlur: () => void;
    value: any;
    hasError: boolean;
  }) => React.ReactNode);
}

export interface FormSubmitProps extends Omit<ButtonProps, 'onPress' | 'loading'> {
  onSubmit: (data: any) => void;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

