import { PressableProps } from 'react-native';
import { IconSymbolName } from '../Icon';

export interface ButtonProps extends PressableProps {
  children?: React.ReactNode;
  label?: string; // ✅ Simple mode için text label
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: IconSymbolName;
  iconPosition?: 'left' | 'right';
}

export const variantStyles = {
  primary: 'bg-primary-500 active:bg-primary-600',
  secondary: 'bg-secondary-500 active:bg-secondary-600',
  outline: 'bg-transparent border-2 border-primary-500 active:bg-primary-50',
  ghost: 'bg-black dark:bg-white active:bg-gray-100',
  danger: 'bg-red-500 active:bg-red-600',
};

export const sizeStyles = {
  sm: 'h-10 px-4 rounded-lg',
  md: 'h-12 px-6 rounded-lg',
  lg: 'h-14 px-8 rounded-xl',
};

export const textVariantStyles = {
  primary: 'text-white font-semibold',
  secondary: 'text-white font-semibold',
  outline: 'text-primary-500 font-semibold',
  ghost: 'text-gray-700 dark:text-white font-medium',
  danger: 'text-white font-semibold',
};

export const textSizeStyles = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
};

export const loadingColorMap = {
  primary: '#FFFFFF',
  secondary: '#FFFFFF',
  outline: '#3B82F6',
  ghost: '#374151',
  danger: '#FFFFFF',
};