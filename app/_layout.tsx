import '@/assets/css/global.css';
import NavigationBackButton from '@/components/Layout/NavigationBackButton';
import { ThemeProvider, useTheme } from '@/contexts/theme-context';
import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import React from 'react';
import 'react-native-reanimated';


function RootLayoutNav() {
  const { colorScheme } = useTheme();

  return (
    <NavigationThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack
        screenOptions={{
          headerShown: true,
          headerTransparent: false, // false yap
          headerStyle: {
            backgroundColor: colorScheme === 'dark' ? '#121511' : '#ffffff', // Theme'e göre ayarla
          },
          headerTintColor: colorScheme === 'dark' ? '#ffffff' : '#000000',
          headerBackTitle: '',
          headerTitle: '',
          headerLeft: () => <NavigationBackButton />,
          headerShadowVisible: false, // Alt çizgiyi kaldır
          animation: 'slide_from_right',
          contentStyle: {
            backgroundColor: colorScheme === 'dark' ? '#121511' : '#ffffff',
          },
        }}
      />
    </NavigationThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootLayoutNav />
    </ThemeProvider>
  );
}
