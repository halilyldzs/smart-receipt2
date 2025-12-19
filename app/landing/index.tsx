import ReusableSafeAreaView from '@/components/Layout/ReusableSafeAreaView';
import Button from '@/components/ui/Button';
import { Stack, useRouter } from 'expo-router';
import React from 'react';
import { Image, Text, View } from 'react-native';

export default function LandingScreen() {
  const router = useRouter();

  return (
    <ReusableSafeAreaView edges={['top']}>
      <Stack.Screen 
        options={{ headerShown: false, headerTransparent: true }} 
      />
      <View className="flex-1 px-6 pt-12 pb-6">
        <View className="items-center pt-8 mb-4">
          <Image
            source={require('@/assets/images/logo.png')}
            style={{ width: '85%', height: 240 }}
            resizeMode="contain"
          />
        </View>

          <View className="gap-10">
            <Text
              className="text-[32px] font-bold font-alfa-slab-one leading-[30px] text-black dark:text-white text-center px-2 uppercase tracking-wide"
            >
              ONE ACCOUNT FOR ALL THE RECEIPTS YOUR GROCERIES
            </Text>

            <View className="gap-3">
              <View className="flex-row gap-3 w-full">
                <Button
                  variant="primary"
                  className="rounded-full  flex-1"
                  onPress={() => {
                    router.push('/auth/login');
                  }}
                >
                  <Button.Text className="font-bold text-lg text-interactive-primary">Login</Button.Text>
                </Button>

                <Button
                  variant="primary"
                  className="rounded-full  flex-1"
                  onPress={() => {
                    router.push('/auth/register');
                  }}
                >
                  <Button.Text className="font-bold text-lg text-interactive-primary">Register</Button.Text>
                </Button>
              </View>

              <Button
                variant="ghost"
                className="rounded-full"
                onPress={() => {
                  router.push('/(tabs)');
                }}
              >
          
      
             <Button.Text className="font-bold text-lg text-white dark:text-black">Sign in with Apple</Button.Text>
            </Button>
          </View>
        </View>
      </View>
    </ReusableSafeAreaView>
  );
}
