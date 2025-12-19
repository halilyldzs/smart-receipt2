import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { z } from 'zod';
import { FormProps } from './Form.types';

function Form<T extends z.ZodType<any, any>>({ 
  children, 
  schema, 
  defaultValues,
  mode = 'onChange' 
}: FormProps<T>) {
  type FormData = z.infer<T>;
  
  const form = useForm<FormData>({
    resolver: zodResolver(schema) as any,
    mode,
    defaultValues: defaultValues as any,
    reValidateMode: 'onChange',
  });

  return (
    <FormProvider {...form}>
      {children}
    </FormProvider>
  );
}

export default Form;

