import React from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';

export default function RunnerOrdersScreen({}: NativeStackScreenProps<RootStackParamList, 'RunnerOrders'>) {
  return (
    <View style={{ padding: 16 }}>
      <Text>Runner Assigned Orders</Text>
      <Button title="Mark Delivered" onPress={() => {}} />
    </View>
  );
}
