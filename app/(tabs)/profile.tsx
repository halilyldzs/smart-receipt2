import ThemeToggle from '@/components/ThemeToggle/ThemeToggle';
import Button from '@/components/ui/Button/Button';
import React from 'react';
import { ScrollView, Text, View } from 'react-native';

export default function ProfileScreen() {
  const menuItems = [
    { icon: 'gear', label: 'Settings' },
    { icon: 'bell.fill', label: 'Notifications' },
    { icon: 'questionmark.circle', label: 'Help & Support' },
    { icon: 'info.circle', label: 'About' },
  ];

  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900">
      <View className="flex-1 p-6">
        <Text className="text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-8">
          Profile
        </Text>
        
        <View className="items-center mb-8">
          <View className="w-24 h-24 bg-blue-500 rounded-full items-center justify-center mb-4">
            <Text className="text-4xl text-white font-bold">U</Text>
          </View>
          <Text className="text-xl font-semibold text-gray-900 dark:text-white">User Name</Text>
          <Text className="text-gray-500 dark:text-gray-400 mt-1">user@example.com</Text>
        </View>

        <View className="mb-6">
          <Text className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 px-1">
            APPEARANCE
          </Text>
          <ThemeToggle />
        </View>

        <Text className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3 px-1">
          MENU
        </Text>

        <View className="flex-col gap-y-2">
          {menuItems.map((item, index) => (
            <Button 
              key={index} 
              variant="secondary" 
              size="lg" 
              className="justify-start"
            >
              <Button.Content className="w-full">
                <Button.Icon 
                  name={item.icon as any}
                  size={24}
                  className="text-gray-500 dark:text-gray-400" 
                />
                <Button.Text className="flex-1 text-left text-gray-900 dark:text-gray-100 font-semibold text-lg">
                  {item.label}
                </Button.Text>
                <Button.Icon 
                  name="chevron.right"
                  size={20}
                  className="text-gray-400 dark:text-gray-500" 
                />
              </Button.Content>
            </Button>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

