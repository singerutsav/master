import React from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';

export default function CatalogScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'Catalog'>) {
  return (
    <View style={{ padding: 16 }}>
      <Text>Catalog (mock data)</Text>
      <Button title="Product" onPress={() => navigation.navigate('Product', { skuId: 'sku1' })} />
    </View>
  );
}
