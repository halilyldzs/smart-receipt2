import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { View } from 'react-native';
import { FormFieldProps } from '../Form.types';
import { FormItemDescription, FormItemError, FormItemLabel } from '../FormItem/FormItem.components';

function FormFieldContent({
  name,
  children,
}: {
  name: string;
  children: FormFieldProps['children'];
}) {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ 
        field: { onChange, onBlur, value }, 
        fieldState: { error }
      }) => {
        console.log(`Field "${name}":`, {
          value,
          error: error?.message,
          hasError: !!error
        });

        return (
          <>
            {typeof children === 'function' 
              ? children({ 
                  onChange, 
                  onBlur, 
                  value, 
                  hasError: !!error
                })
              : children}
            
            {error?.message && (
              <FormItemError>{error.message}</FormItemError>
            )}
          </>
        );
      }}
    />
  );
}

function FormFieldRoot({
  name,
  label,
  labelSize = 'md',
  required = false,
  description,
  className,
  children,
}: FormFieldProps) {
  return (
    <View className={className}>
      {label && (
        <FormItemLabel size={labelSize} required={required}>
          {label}
        </FormItemLabel>
      )}
      
      {description && (
        <FormItemDescription>
          {description}
        </FormItemDescription>
      )}
      
      <FormFieldContent name={name}>
        {children}
      </FormFieldContent>
    </View>
  );
}

const FormField = Object.assign(FormFieldRoot, {
  Label: FormItemLabel,
  Error: FormItemError,
  Description: FormItemDescription,
});

export default FormField;