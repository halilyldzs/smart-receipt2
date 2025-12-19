export interface ThemeMode {
    key: 'light' | 'dark' | 'system';
    label: string;
    icon: string;
}


export const THEME_MODES: ThemeMode[] = [
    { key: 'light' as const, label: 'Light', icon: 'sun.max.fill' },
    { key: 'dark' as const, label: 'Dark', icon: 'moon.fill' },

];

export interface ThemeModeButtonProps {
    mode: ThemeMode;
    isActive: boolean;
    onPress: () => void;
}

