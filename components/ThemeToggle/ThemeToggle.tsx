import { useTheme } from '@/contexts/theme-context';
import { View } from 'react-native';
import Button from '../ui/Button/Button';
import { THEME_MODES, ThemeModeButtonProps } from './ThemeToggle.types';

function ThemeModeButton({ 
  mode, 
  isActive, 
  onPress
}: ThemeModeButtonProps) {
  const iconClassName = isActive 
    ? 'text-black dark:text-white' 
    : 'text-gray-400 dark:text-gray-400';
  
  const textClassName = `
    font-semibold text-sm transition-all
    ${isActive 
      ? 'text-gray-900 dark:text-white' 
      : 'text-gray-500 dark:text-gray-400'}
  `;

  return (
    <Button
      onPress={onPress}
      variant="ghost"
      size="sm"
      className={`
        flex-1 py-2.5 px-4 rounded-lg transition-all
        ${isActive 
          ? 'bg-white dark:bg-gray-700 shadow-sm' 
          : 'bg-transparent dark:bg-transparent'}
      `}
    >
      <Button.Content>
        <Button.Icon name={mode.icon as any} size={18} className={iconClassName} />
        <Button.Text className={textClassName}>{mode.label}</Button.Text>
      </Button.Content>
    </Button>
  );
}

function ThemeToggle() {
  const { themeMode, setThemeMode } = useTheme();

  return (
    <View className="bg-gray-100 dark:bg-gray-800 p-1.5 rounded-xl flex-row will-change-variable gap-1">
      {THEME_MODES.map((mode) => (
        <ThemeModeButton
          key={mode.key}
          mode={mode}
          isActive={themeMode === mode.key}
          onPress={() => setThemeMode(mode.key)}
        />
      ))}
    </View>
  );
}

export default ThemeToggle;
