import React from 'react';
import { ScrollView, Text, View } from 'react-native';

export default function ReceiptsScreen() {
  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900">
      <View className="flex-1 p-6">
        <Text className="text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-6">
          My Receipts
        </Text>
        
        <View className="flex-1 items-center justify-center py-20">
          <Text className="text-6xl mb-4">📄</Text>
          <Text className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No receipts yet
          </Text>
          <Text className="text-gray-500 dark:text-gray-400 text-center px-8">
            Start by scanning your first receipt using the scan tab
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

