import NavigationBackButton from '@/components/Layout/NavigationBackButton';
import ReusableKeyboardAvoidView from '@/components/Layout/ReusableKeyboardAvoidView';
import ReusableSafeAreaView from '@/components/Layout/ReusableSafeAreaView';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import EmailStep from './components/EmailStep';
import { AccountType, RegisterData } from './types';

export default function RegisterScreen() {  
  const router = useRouter();
  const params = useLocalSearchParams<{
    step?: string;
  }>();

  const currentStep = parseInt(params.step || '1');
  
  const [registerData, setRegisterData] = useState<RegisterData>({
    email: '',
    name: '',
    password: '',
    confirmPassword: '',
    accountType: AccountType.PERSONAL,
  });

  const handleBackPress = () => {
    if (currentStep > 1) {
      router.setParams({
        step: String(currentStep - 1),
      });
    } else {
      router.back();
    }
  };

  const handleEmailStepNext = (email: string, name: string) => {
    setRegisterData((prev) => ({
      ...prev,
      email,
      name,
    }));
    router.setParams({
      step: '2',
    });
  };
  
  const handleSubmit = () => {
    console.log('Register data:', registerData);
  };
  
  return (
    <>
      <Stack.Screen
        options={{
          headerLeft: () => (
            <NavigationBackButton onPress={handleBackPress} />
          ),
        }}
      />
      <ReusableSafeAreaView>
        <ReusableKeyboardAvoidView>
          {currentStep === 1 && (
            <EmailStep 
              onNext={handleEmailStepNext}
              defaultEmail={registerData.email}
              defaultName={registerData.name}
            />
          )}
        </ReusableKeyboardAvoidView>
      </ReusableSafeAreaView>
    </>
  );
}