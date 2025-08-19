import React from 'react';
import { Text, View } from 'react-native';

export default function StationBadge({ code }: { code: string }) {
  return (
    <View style={{ paddingHorizontal: 8, paddingVertical: 4, backgroundColor: '#eee', borderRadius: 4 }}>
      <Text>{code}</Text>
    </View>
  );
}
