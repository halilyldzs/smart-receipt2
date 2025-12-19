import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight } from 'expo-symbols';
import { StyleProp, TextStyle } from 'react-native';

export const ICON_MAPPING = {
  // Navigation
  'house.fill': 'home',
  'arrow.left': 'arrow-back',
  'arrow.right': 'arrow-forward',
  'chevron.left': 'chevron-left',
  'chevron.right': 'chevron-right',
  'chevron.up': 'expand-less',
  'chevron.down': 'expand-more',
  
  // Actions
  'paperplane.fill': 'send',
  'camera.fill': 'camera',
  'plus': 'add',
  'minus': 'remove',
  'xmark': 'close',
  'checkmark': 'check',
  'checkmark.circle.fill': 'check-circle',
  'trash': 'delete',
  'pencil': 'edit',
  
  // Content
  'doc.text.fill': 'description',
  'photo': 'image',
  'list.bullet': 'list',
  'magnifyingglass': 'search',
  
  // User
  'person.fill': 'person',
  'person.circle': 'account-circle',
  
  // Security
  'eye.fill': 'visibility',
  'eye.slash.fill': 'visibility-off',
  'envelope.fill': 'email',
  'lock.fill': 'lock',
  'lock.open': 'lock-open',
  
  // Settings & Info
  'gear': 'settings',
  'bell.fill': 'notifications',
  'questionmark.circle': 'help',
  'info.circle': 'info',
  'exclamationmark.triangle': 'warning',
  
  // Theme
  'sun.max.fill': 'wb-sunny',
  'moon.fill': 'nightlight-round',
  
  // Code
  'chevron.left.forwardslash.chevron.right': 'code',
} as Partial<
  Record<
    import('expo-symbols').SymbolViewProps['name'],
    React.ComponentProps<typeof MaterialIcons>['name']
  >
>;

export type IconSymbolName = keyof typeof ICON_MAPPING;

export interface IconProps {
  name: IconSymbolName;
  size?: number;
  className?: string;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}

