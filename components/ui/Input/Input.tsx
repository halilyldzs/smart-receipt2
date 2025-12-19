// Input/Input.tsx
import React, { forwardRef, useMemo, useState } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { twMerge } from 'tailwind-merge';
import Icon from '../Icon/Icon';
import { InputProps, inputSizeStyles } from './Input.types';

const InputRoot = forwardRef<TextInput, InputProps>(({
  leftIcon,
  rightIcon,
  onRightIconPress,
  secureTextEntry,
  className,
  hasError,
  size = 'lg',
  children,
  ...props
}, ref) => {
  const [isSecure, setIsSecure] = useState(secureTextEntry || false);
  const sizeClasses = inputSizeStyles[size];

  const borderColorClass = useMemo(() => {
    if (hasError) return 'border-error';
    return 'border-interactive-secondary focus:border-primary-600 dark:focus:border-primary-500';
  }, [hasError]);

  const containerClassName = useMemo(() => twMerge(
    'flex-row items-center',
    'bg-white dark:bg-base-light',
    'border rounded-[10px]',
    'transition-colors duration-200',
    sizeClasses.container,
    sizeClasses.padding,
    borderColorClass,
    className,
  ), [sizeClasses, borderColorClass, className]);

  return (
    <View className={containerClassName}>
      {leftIcon && (
        <InputLeftIcon name={leftIcon} />
      )}
      
      {children || (
        <TextInput
          ref={ref}
          className={twMerge(
            'flex-1 text-content-primary dark:text-white',
            sizeClasses.text
          )}
          placeholderTextColor="#868685"
          secureTextEntry={isSecure}
          {...props}
        />
      )}
      
      {secureTextEntry && (
        <InputSecureToggle 
          isSecure={isSecure} 
          onToggle={() => setIsSecure(!isSecure)} 
        />
      )}
      
      {rightIcon && !secureTextEntry && (
        <InputRightIcon name={rightIcon} onPress={onRightIconPress} />
      )}
    </View>
  );
});

InputRoot.displayName = 'Input';

function InputLeftIcon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <View className="mr-3">
      <Icon name={name as any} size={size} />
    </View>
  );
}

function InputRightIcon({ 
  name, 
  size = 20, 
  onPress 
}: { 
  name: string; 
  size?: number; 
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      className="ml-3 active:opacity-70 transition-opacity"
    >
      <Icon name={name as any} size={size} />
    </TouchableOpacity>
  );
}

function InputSecureToggle({ 
  isSecure, 
  onToggle 
}: { 
  isSecure: boolean; 
  onToggle: () => void;
}) {
  return (
    <TouchableOpacity 
      onPress={onToggle}
      className="ml-3 active:opacity-70 transition-opacity"
    >
      <Icon 
        name={isSecure ? 'eye.slash.fill' : 'eye.fill'} 
        size={20} 
      />
    </TouchableOpacity>
  );
}

const InputField = forwardRef<TextInput, Omit<InputProps, 'leftIcon' | 'rightIcon'>>(
  ({ className, size = 'lg', ...props }, ref) => {
    const sizeClasses = inputSizeStyles[size];

    return (
      <TextInput
        ref={ref}
        className={twMerge(
          'flex-1 text-content-primary dark:text-white',
          sizeClasses.text,
          className
        )}
        placeholderTextColor="#868685"
        {...props}
      />
    );
  }
);

InputField.displayName = 'Input.Field';

function InputSlot({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

const Input = Object.assign(InputRoot, {
  Field: InputField,
  LeftIcon: InputLeftIcon,
  RightIcon: InputRightIcon,
  SecureToggle: InputSecureToggle,
  Slot: InputSlot,
});

export default Input;