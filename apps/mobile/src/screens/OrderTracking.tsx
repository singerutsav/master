import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';

export default function OrderTrackingScreen({ route, navigation }: NativeStackScreenProps<RootStackParamList, 'OrderTracking'>) {
  const { orderId } = route.params;
  const [status, setStatus] = useState('CONFIRMED');

  const advance = () => {
    const stages = ['CONFIRMED', 'PACKED', 'DISPATCHED', 'ARRIVING', 'DELIVERED'];
    const next = stages[Math.min(stages.indexOf(status) + 1, stages.length - 1)];
    setStatus(next);
  };

  return (
    <View style={{ padding: 16 }}>
      <Text>Order {orderId} - {status}</Text>
      {status !== 'DELIVERED' && <Button title="Advance Status" onPress={advance} />}
      {status === 'DELIVERED' && <Button title="Back Home" onPress={() => navigation.navigate('Home')} />}
    </View>
  );
}
