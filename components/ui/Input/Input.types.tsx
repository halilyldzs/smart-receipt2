import { TextInputProps } from "react-native";

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends TextInputProps {
  leftIcon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
  hasError?: boolean;
  size?: InputSize;
}

// Input size styles based on design system
export const inputSizeStyles = {
  sm: {
    container: 'h-12',
    text: 'text-sm',
    padding: 'p-3',
  },
  md: {
    container: 'h-14',
    text: 'text-base',
    padding: 'p-4',
  },
  lg: {
    container: 'h-16',
    text: 'text-lg',
    padding: 'p-5',
  },
};