import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { fetchJourneyByPNR } from '../services/pnr';

export default function PnrScreen({ navigation }: NativeStackScreenProps<RootStackParamList, 'PNR'>) {
  const [pnr, setPnr] = useState('');
  const [result, setResult] = useState<any>(null);

  const onLookup = async () => {
    const res = await fetchJourneyByPNR(pnr);
    setResult(res);
    navigation.replace('Home');
  };

  return (
    <View style={{ padding: 16 }}>
      <Text>Enter PNR</Text>
      <TextInput value={pnr} onChangeText={setPnr} style={{ borderWidth: 1, marginVertical: 8 }} />
      <Button title="Lookup" onPress={onLookup} />
      {result && <Text>{JSON.stringify(result)}</Text>}
    </View>
  );
}
