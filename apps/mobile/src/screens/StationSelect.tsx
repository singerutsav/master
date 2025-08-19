import React from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';

export default function StationSelectScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'StationSelect'>) {
  return (
    <View style={{ padding: 16 }}>
      <Text>Select Delivery Station</Text>
      <Button title="Pay" onPress={() => navigation.navigate('Payment')} />
    </View>
  );
}
