import React from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';

// Payment is mocked unless Razorpay keys are provided

export default function PaymentScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Payment'>) {
  const pay = () => {
    navigation.replace('OrderTracking', { orderId: 'order1' });
  };
  return (
    <View style={{ padding: 16 }}>
      <Text>Mock Payment</Text>
      <Button title="Pay" onPress={pay} />
    </View>
  );
}
