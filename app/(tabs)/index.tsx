import React from 'react';
import { ScrollView, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ScrollView className="flex-1 bg-white dark:bg-gray-900">
      <View className="flex-1 p-6">
        <Text className="text-3xl font-bold text-gray-900 dark:text-white mt-12 mb-6">
          Dashboard
        </Text>
        
        <View className="bg-blue-50 dark:bg-blue-900 p-6 rounded-2xl mb-6">
          <Text className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
            Welcome to Smart Receipt! 👋
          </Text>
          <Text className="text-blue-700 dark:text-blue-200">
            Start scanning your receipts and manage your expenses easily.
          </Text>
        </View>

        <View className="space-y-4">
          <View className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
            <Text className="text-sm text-gray-500 dark:text-gray-400">Total Receipts</Text>
            <Text className="text-2xl font-bold text-gray-900 dark:text-white mt-1">0</Text>
          </View>
          
          <View className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
            <Text className="text-sm text-gray-500 dark:text-gray-400">This Month</Text>
            <Text className="text-2xl font-bold text-gray-900 dark:text-white mt-1">$0.00</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

