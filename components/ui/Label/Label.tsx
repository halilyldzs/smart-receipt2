import React from 'react';
import { Text } from 'react-native';
import { twMerge } from 'tailwind-merge';
import { LabelProps, labelSizeStyles } from './Label.types';


function Label({ children, className, size = 'sm', ...props }: LabelProps) {   
  return (
      <Text 
        className={twMerge(
          'font-inter tracking-[0.01em] font-normal text-content-secondary',
          labelSizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
      </Text>
  )
}

export default Label;