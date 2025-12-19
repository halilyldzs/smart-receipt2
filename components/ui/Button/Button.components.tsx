import React from 'react';
import { Text, View } from 'react-native';
import { twMerge } from 'tailwind-merge';
import { IconSymbolName } from '../Icon';
import Icon from '../Icon/Icon';

// Button.Icon
export interface ButtonIconProps {
  name: IconSymbolName;
  size?: number;
  className?: string;
}

export function ButtonIcon({ name, size = 20, className }: ButtonIconProps) {
  return <Icon name={name} size={size} className={className} />;
}

// Button.Text
export interface ButtonTextProps {
  children: React.ReactNode;
  className?: string;
}

export function ButtonText({ children, className }: ButtonTextProps) {
  return <Text className={className}>{children}</Text>;
}

// Button.Content
interface ButtonContentProps {
  children: React.ReactNode;
  className?: string;
}

export function ButtonContent({ children, className }: ButtonContentProps) {
  return (
    <View className={twMerge('flex-row items-center gap-2', className)}>
      {children}
    </View>
  );
}

// Button.Slot
interface ButtonSlotProps {
  children: React.ReactNode;
  className?: string;
}

export function ButtonSlot({ children, className }: ButtonSlotProps) {
  return <View className={className}>{children}</View>;
}