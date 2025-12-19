import { TextProps } from "react-native";

export type LabelSize = 'xs' | 'sm' | 'md' | 'lg';

export interface LabelProps extends TextProps {
  className?: string;
  size?: LabelSize;
}

// Label size styles based on design system
export const labelSizeStyles = {
  xs: 'text-[12px] leading-[18px]',   // Extra small
  sm: 'text-[14px] leading-[22px]',   // Small (default from design)
  md: 'text-[16px] leading-[24px]',   // Medium
  lg: 'text-[18px] leading-[28px]',   // Large
};