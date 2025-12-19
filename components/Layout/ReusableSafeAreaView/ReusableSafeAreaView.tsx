import React from 'react';
import { SafeAreaView, SafeAreaViewProps } from 'react-native-safe-area-context';
import { twMerge } from 'tailwind-merge';

import { styled } from 'nativewind';

interface ReusableSafeAreaViewProps extends SafeAreaViewProps {
  className?: string;
}

const StyledSafeAreaView = styled(SafeAreaView);

export default function ReusableSafeAreaView({
  children,
  className,
  edges,
  ...props
}: ReusableSafeAreaViewProps) {
  return (
    <StyledSafeAreaView 
      edges={edges || ['bottom']}
      className={twMerge('flex-1 bg-white dark:bg-base-dark', className)} 
      {...props}
    >
      {children}
    </StyledSafeAreaView>
  );
}

