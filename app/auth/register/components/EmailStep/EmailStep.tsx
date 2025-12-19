import Form, { FormItem, FormSubmit } from '@/components/ui/Form';
import React from 'react';
import { Text, View } from 'react-native';
import { EmailStepFormData, emailStepSchema } from './EmailStep.constants';
import { EmailStepProps } from './EmailStep.types';

function EmailStep({ onNext, defaultEmail = '', defaultName = '' }: EmailStepProps) {
  const handleSubmit = (data: EmailStepFormData) => {
    console.log('handleSubmit', data);
    
    onNext(data.email.trim(), data.name.trim());
  };

  return (  
    <Form 
      schema={emailStepSchema} 
      onSubmit={handleSubmit}
      mode="onSubmit"
      defaultValues={{
        email: defaultEmail,
        name: defaultName,
      }}
    >
      <View className="flex-1">
        <View className="flex-1 p-4 gap-y-4">
          <Text className="text-[32px] font-bold text-black dark:text-white leading-tight">
            Create your account quickly, enter your email
          </Text>

          <FormItem.Email   
            name="email"
            label="Your email"
            placeholder="john.doe@gmail.com"
            inputSize="md"
            labelSize="md"
            autoComplete="email"
          />

          <FormItem.Text
            name="name"
            label="Your name"
            placeholder="Canberk Köse"
            inputSize="md"
            labelSize="md"
            autoCapitalize="words"
            autoComplete="name"
          />
        </View>

        <View className="px-4 pt-2 pb-6">
          <FormSubmit 
            onSubmit={handleSubmit}
            variant="primary"
            className="rounded-full h-14"
          >
            <FormSubmit.Text className="font-bold text-lg text-black">
              Next
            </FormSubmit.Text>
          </FormSubmit>
        </View>
      </View>
    </Form>
  )
}

export default EmailStep;