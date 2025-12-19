import Input from '@/components/ui/Input';
import React from 'react';
import { FormItemProps } from '../Form.types';
import FormField from '../FormField';


// FormItem.Text - Text input
function FormTextItemRoot({ inputSize = 'md', ...props }: FormItemProps) {
  return (
    <FormField {...props}>
      {({ onChange, onBlur, value, hasError }) => (
        <Input
          size={inputSize}
          placeholder={props.placeholder}
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          hasError={hasError}
          {...props}
        />
      )}
    </FormField>
  );
}

// FormItem.Email - Email input
function FormEmailItemRoot({ inputSize = 'md', ...props }: FormItemProps) {
  return (
    <FormField {...props}>
      {({ onChange, onBlur, value, hasError }) => (
        <Input
          size={inputSize}
          placeholder={props.placeholder}
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          hasError={hasError}
          keyboardType="email-address"
          autoCapitalize="none"
          {...props}
        />
      )}
    </FormField>
  );
}

// FormItem.Password - Password input
function FormPasswordItemRoot({ inputSize = 'md', ...props }: FormItemProps) {
  return (
    <FormField {...props}>
      {({ onChange, onBlur, value, hasError }) => (
        <Input
          size={inputSize}
          placeholder={props.placeholder}
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          hasError={hasError}
          secureTextEntry
          {...props}
        />
      )}
    </FormField>
  );
}

// FormItem.Number - Number input
function FormNumberItemRoot({ inputSize = 'md', ...props }: FormItemProps) {
  return (
    <FormField {...props}>
      {({ onChange, onBlur, value, hasError }) => (
        <Input
          size={inputSize}
          placeholder={props.placeholder}
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          hasError={hasError}
          keyboardType="numeric"
          {...props}
        />
      )}
    </FormField>
  );
}

// FormItem.Textarea - Multiline input
function FormTextareaItemRoot({ inputSize = 'md', ...props }: FormItemProps) {
  return (
    <FormField {...props}>
      {({ onChange, onBlur, value, hasError }) => (
        <Input
          size={inputSize}
          placeholder={props.placeholder}
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          hasError={hasError}
          multiline
          numberOfLines={4}
          {...props}
        />
      )}
    </FormField>
  );
}

// Main FormItem with compound pattern
const FormItem = Object.assign(FormTextItemRoot, {
  Text: FormTextItemRoot,
  Email: FormEmailItemRoot,
  Password: FormPasswordItemRoot,
  Number: FormNumberItemRoot,
  Textarea: FormTextareaItemRoot,
});

export default FormItem;

