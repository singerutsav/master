import React from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';

// Simplified mock auth screen

export default function LoginScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Login'>) {
  const mockLogin = () => {
    navigation.replace('PNR');
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Login with Phone OTP (mocked)</Text>
      <Button title="Login" onPress={mockLogin} />
    </View>
  );
}
