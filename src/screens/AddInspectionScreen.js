import React, { useLayoutEffect, useState } from 'react';
import { ScrollView, View, Text, Switch, Alert, StyleSheet } from 'react-native';
import { useApiary } from '../context/ApiaryContext';
import { HeaderButton } from '../components/HeaderButtons';
import { Label, Input, Chips } from '../components/ui';
import { colors } from '../theme';

export default function AddInspectionScreen({ route, navigation }) {
  // Params received from HiveDetailScreen
  const { hiveId, hiveName } = route.params;
  const { addInspection } = useApiary();

  const [broodFrames, setBroodFrames] = useState('');
  const [varroa, setVarroa] = useState('');
  const [queenSeen, setQueenSeen] = useState(true);
  const [mood, setMood] = useState('Calm');
  const [notes, setNotes] = useState('');

  const save = () => {
    if (broodFrames === '' || varroa === '') {
      Alert.alert('Missing data', 'Please enter brood frames and varroa count.');
      return;
    }
    addInspection({
      hiveId,
      date: new Date().toISOString().slice(0, 10),
      broodFrames: Number(broodFrames),
      varroa: Number(varroa),
      queenSeen,
      mood,
      notes,
    });
    // UPDATES DATA, then returns to HiveDetail (which re-renders with new inspection)
    navigation.goBack();
  };

  // HEADER BUTTONS: Save (updates data) and Cancel (goes back)
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <HeaderButton icon="checkmark-circle" label="Save" onPress={save} />,
      headerLeft: () => <HeaderButton label="Cancel" onPress={() => navigation.goBack()} />,
    });
  });

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <Text style={styles.hint}>Logging inspection for <Text style={styles.bold}>{hiveName}</Text> (id: {hiveId})</Text>

      <Label>Frames with brood</Label>
      <Input keyboardType="numeric" value={broodFrames} onChangeText={setBroodFrames} placeholder="e.g. 6" />

      <Label>Varroa mites per 100 bees (alcohol wash)</Label>
      <Input keyboardType="numeric" value={varroa} onChangeText={setVarroa} placeholder="e.g. 2  (3+ needs treatment)" />

      <View style={styles.switchRow}>
        <Text style={styles.bold}>Queen seen?</Text>
        <Switch value={queenSeen} onValueChange={setQueenSeen} trackColor={{ true: colors.honey }} />
      </View>

      <Label>Colony temperament</Label>
      <Chips options={['Calm', 'Nervous', 'Defensive']} value={mood} onChange={setMood} />

      <Label>Notes</Label>
      <Input multiline value={notes} onChangeText={setNotes} placeholder="Stores, swarm cells, disease signs..." style={{ minHeight: 80 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream, padding: 16 },
  hint: { color: colors.muted },
  bold: { fontWeight: 'bold', color: colors.text },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 },
});
