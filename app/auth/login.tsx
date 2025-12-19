import ReusableKeyboardAvoidView from '@/components/Layout/ReusableKeyboardAvoidView';
import ReusableSafeAreaView from '@/components/Layout/ReusableSafeAreaView';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ScrollView, Text, View } from 'react-native';
import { z } from 'zod';

// Validation schema
const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Invalid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const router = useRouter();
  
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      // Login logic here
      console.log('Login with:', data);
      
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // After successful login, navigate to tabs
      router.push('/(tabs)');
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <ReusableSafeAreaView>
      <ReusableKeyboardAvoidView>
        <ScrollView className="flex-1 px-6">
          <View className="mb-8">
            <Text className="text-4xl font-bold text-black dark:text-white mb-2">
              Welcome Back
            </Text>
            <Text className="text-gray-600 dark:text-gray-400 text-base">
              Sign in to continue
            </Text>
          </View>

          <View className="gap-4 mb-6">
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value, ref } }) => (
            <Input
              ref={ref}
              placeholder="Email"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              keyboardType="email-address"
              autoCapitalize="none"
              error={errors.email?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value, ref } }) => (
            <Input
              ref={ref}
              placeholder="Password"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              secureTextEntry
              error={errors.password?.message}
            />
          )}
        />
      </View>

          <Button
            variant="primary"
            className="rounded-full  mb-6"
            onPress={handleSubmit(onSubmit)}
            disabled={isSubmitting}
          >
            <Button.Text className="font-bold text-lg text-black">
              {isSubmitting ? 'Logging in...' : 'Login'}
            </Button.Text>
          </Button>
        </ScrollView>
      </ReusableKeyboardAvoidView>
    </ReusableSafeAreaView>
  );
}