import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';

export default function PartnerOrdersScreen({}: NativeStackScreenProps<RootStackParamList, 'PartnerOrders'>) {
  const [status, setStatus] = useState<'ACCEPT' | 'PACKED'>('ACCEPT');
  return (
    <View style={{ padding: 16 }}>
      <Text>Partner Orders Queue</Text>
      <Button title={`Mark ${status === 'ACCEPT' ? 'Packed' : 'Dispatched'}`} onPress={() => setStatus('PACKED')} />
    </View>
  );
}
