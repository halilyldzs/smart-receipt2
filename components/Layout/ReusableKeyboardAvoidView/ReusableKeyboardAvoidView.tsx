import { styled } from 'nativewind';
import React from 'react';
import { KeyboardAvoidingView, KeyboardAvoidingViewProps, Platform } from 'react-native';
import { twMerge } from 'tailwind-merge';

interface ReusableKeyboardAvoidViewProps extends KeyboardAvoidingViewProps {
  className?: string;
}

const StyledKeyboardAvoidingView = styled(KeyboardAvoidingView);
function ReusableKeyboardAvoidView({
  children,
  className,
  behavior,
  ...props
}: ReusableKeyboardAvoidViewProps) {
  return (
    <StyledKeyboardAvoidingView
      behavior={behavior || (Platform.OS === 'ios' ? 'padding' : 'height')}
      className={twMerge('flex-1', className)}
      {...props}
    >
      {children}
    </StyledKeyboardAvoidingView>
  );
}

export default ReusableKeyboardAvoidView