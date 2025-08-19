import React from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';

export default function CartScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Cart'>) {
  return (
    <View style={{ padding: 16 }}>
      <Text>Cart Items (mock)</Text>
      <Button title="Select Station" onPress={() => navigation.navigate('StationSelect')} />
    </View>
  );
}
