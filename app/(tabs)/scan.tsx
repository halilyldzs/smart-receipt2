import Icon from '@/components/ui/Icon/Icon';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export default function ScanScreen() {
  return (
    <View className="flex-1 bg-white dark:bg-gray-900 items-center justify-center p-6">
      <View className="items-center">
        <View className="w-32 h-32 bg-blue-100 dark:bg-blue-900 rounded-full items-center justify-center mb-6">
          <Icon name="camera.fill" size={60} className="text-blue-500" />
        </View>
        
        <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-3 text-center">
          Scan Receipt
        </Text>
        
        <Text className="text-gray-600 dark:text-gray-400 text-center mb-8 px-8">
          Capture your receipt and let AI extract all the information automatically
        </Text>
        
        <TouchableOpacity className="bg-blue-500 px-8 py-4 rounded-full active:opacity-80">
          <Text className="text-white font-semibold text-lg">Open Camera</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

