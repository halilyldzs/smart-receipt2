import Label from '@/components/ui/Label';
import React from 'react';
import { Text, View } from 'react-native';

// FormItem.Error - Error message display
export interface FormItemErrorProps {
  children?: React.ReactNode;
  className?: string;
}

export function FormItemError({ children, className }: FormItemErrorProps) {
  if (!children) return null;
  
  return (
    <Text className={`text-error text-sm mt-1 ml-1 ${className || ''}`}>
      {children}
    </Text>
  );
}

// FormItem.Label - Label wrapper
export interface FormItemLabelProps {
  children: React.ReactNode;
  required?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

export function FormItemLabel({ children, required, size = 'md', className }: FormItemLabelProps) {
  return (
    <View className="flex-row items-center mb-2">
      <Label size={size} className={className}>
        {children}
      </Label>
      {required && (
        <Label className="text-error ml-1">*</Label>
      )}
    </View>
  );
}

// FormItem.Description - Helper text
export interface FormItemDescriptionProps {
  children: React.ReactNode;
  className?: string;
}

export function FormItemDescription({ children, className }: FormItemDescriptionProps) {
  return (
    <Text className={`text-sm text-gray-600 dark:text-gray-400 mb-2 ${className || ''}`}>
      {children}
    </Text>
  );
}

