import Button from '@/components/ui/Button';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { FormSubmitProps } from '../Form.types';

function FormSubmitRoot({ 
  children, 
  onSubmit,
  disabled,
  className,
  variant = 'primary',
  size = 'md',
  ...buttonProps 
}: FormSubmitProps) {
  const { handleSubmit, formState: { isSubmitting } } = useFormContext();


  const submit = () => {
    console.log('submit');
    
    handleSubmit(onSubmit)();
  }

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onPress={submit}
      disabled={disabled || isSubmitting}
      loading={isSubmitting}
      {...buttonProps}
    >
      {children}
    </Button>
  );
}

// Button'ın subcomponentlerini FormSubmit'e ekle
const FormSubmit = Object.assign(FormSubmitRoot, {
  Icon: Button.Icon,
  Text: Button.Text,
  Content: Button.Content,
  Slot: Button.Slot,
});

export default FormSubmit;

