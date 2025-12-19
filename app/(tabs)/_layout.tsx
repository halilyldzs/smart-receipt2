import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import HapticTab from '@/components/Layout/HapticTab/HapticTab';
import Icon from '@/components/ui/Icon/Icon';
import { useTheme } from '@/contexts/theme-context';

export default function TabLayout() {
  const { colorScheme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colorScheme === 'dark' ? '#fff' : '#000',
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
          },
          default: {},
        }),
      }}>
   
      <Tabs.Screen
        name="scan"
        options={{
          tabBarIcon: ({ color }) => <Icon name="camera.fill" size={28} style={{ color }} />,
        }}
      />
      <Tabs.Screen
        name="receipts"
        options={{
          tabBarIcon: ({ color }) => <Icon name="doc.text.fill" size={28} style={{ color }} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
            
          tabBarIcon: ({ color }) => <Icon name="person.fill" size={28} style={{ color }} />,
        }}
      />
    </Tabs>
  );
}

