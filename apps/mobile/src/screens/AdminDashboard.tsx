import React from 'react';
import { View, Text } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';

export default function AdminDashboardScreen({}: NativeStackScreenProps<RootStackParamList, 'AdminDashboard'>) {
  return (
    <View style={{ padding: 16 }}>
      <Text>Admin Dashboard Placeholder</Text>
    </View>
  );
}
