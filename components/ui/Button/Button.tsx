import React, { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable } from 'react-native';
import { twMerge } from 'tailwind-merge';
import {
  ButtonContent,
  ButtonIcon,
  ButtonSlot,
  ButtonText,
} from './Button.components';
import {
  ButtonProps,
  loadingColorMap,
  sizeStyles,
  textSizeStyles,
  textVariantStyles,
  variantStyles,
} from './Button.types';

interface SimpleRendererProps {
  label?: string;
  children?: React.ReactNode;
  icon?: ButtonProps['icon'];
  iconPosition: 'left' | 'right';
  variant: ButtonProps['variant'];
  size: ButtonProps['size'];
}

function SimpleRenderer({
  label,
  children,
  icon,
  iconPosition,
  variant = 'primary',
  size = 'md',
}: SimpleRendererProps) {
  const textClassName = useMemo(() => twMerge(
    textVariantStyles[variant],
    textSizeStyles[size],
  ), [variant, size]);

  const iconSize = useMemo(() => {
    return size === 'sm' ? 16 : size === 'md' ? 18 : 20;
  }, [size]);

  const textContent = label || (typeof children === 'string' ? children : null);

  return (
    <ButtonContent>
      {icon && iconPosition === 'left' && (
        <ButtonIcon name={icon} size={iconSize} />
      )}
      
      {textContent && (
        <ButtonText className={textClassName}>
          {textContent}
        </ButtonText>
      )}
      
      {icon && iconPosition === 'right' && (
        <ButtonIcon name={icon} size={iconSize} />
      )}
    </ButtonContent>
  );
}

function ButtonRoot({
  children,
  label,
  variant = 'primary',
  size = 'md',
  className,
  loading = false,
  disabled,
  icon,
  iconPosition = 'left',
  ...props
}: ButtonProps) {
  const [isPressed, setIsPressed] = useState(false);

  const buttonClassName = useMemo(() => twMerge(
    variantStyles[variant],
    sizeStyles[size],
    'items-center justify-center',
    'transition-all duration-200 h-14',
    disabled || loading ? 'opacity-50' : '',
    className,
  ), [variant, size, disabled, loading, isPressed, className]);

  const isSimpleMode = useMemo(() => {
    return label !== undefined || typeof children === 'string' || icon !== undefined;
  }, [label, children, icon]);

  return (
    <Pressable
      className={buttonClassName}
      disabled={disabled || loading}
      onPressIn={() => setIsPressed(true)}
      onPressOut={() => setIsPressed(false)}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={loadingColorMap[variant]} />
      ) : isSimpleMode ? (
        <SimpleRenderer
          label={label}
          children={children}
          icon={icon}
          iconPosition={iconPosition}
          variant={variant}
          size={size}
        />
      ) : children}
    </Pressable>
  );
}

const Button = Object.assign(ButtonRoot, {
  Icon: ButtonIcon,
  Text: ButtonText,
  Content: ButtonContent,
  Slot: ButtonSlot,
});

export default Button;