import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { styled } from 'nativewind';
import React from 'react';

import { ICON_MAPPING, IconProps } from './Icon.types';

const StyledMaterialIcons = styled(MaterialIcons);

function Icon({ name, size = 16, className, weight, ...props }: IconProps) {
  return (
    <StyledMaterialIcons
      size={size}
      name={ICON_MAPPING[name] || 'help'}
      className={className}
      {...props}
    />
  );
}

export default Icon;