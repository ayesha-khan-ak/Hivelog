import React, { useLayoutEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useApiary } from '../context/ApiaryContext';
import { HeaderButton } from '../components/HeaderButtons';
import { Card, strengthColor } from '../components/ui';
import { colors } from '../theme';

export default function HiveDetailScreen({ route, navigation }) {
  // RECEIVE ROUTE PARAMS sent from HiveListScreen (or from another tab)
  const { hiveId, hiveName, location } = route.params;
  const { getHive, inspections, harvests } = useApiary();

  const hive = getHive(hiveId);
  const hiveInspections = inspections.filter((i) => i.hiveId === hiveId);
  const totalHoney = harvests.filter((h) => h.hiveId === hiveId).reduce((s, h) => s + h.kg, 0);

  // HEADER BUTTON: "Inspect" passes params again to the next screen
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <HeaderButton
          icon="create"
          label="Inspect"
          onPress={() => navigation.navigate('AddInspection', { hiveId, hiveName })}
        />
      ),
    });
  }, [navigation, hiveId, hiveName]);

  if (!hive) return <Text style={{ padding: 20 }}>Hive not found.</Text>;

  return (
    <View style={styles.container}>
      {/* Shows exactly what was received through route.params */}
      <View style={styles.paramsBox}>
        <Text style={styles.paramsTitle}>Received route params</Text>
        <Text style={styles.mono}>hiveId: "{hiveId}"</Text>
        <Text style={styles.mono}>hiveName: "{hiveName}"</Text>
        <Text style={styles.mono}>location: "{location ?? hive.location}"</Text>
      </View>

      <Card>
        <Text style={styles.big}>{hive.name}</Text>
        <Text style={styles.line}>📍 Location: {hive.location}</Text>
        <Text style={styles.line}>🐝 Breed: {hive.breed}</Text>
        <Text style={styles.line}>👑 Queen year: {hive.queenYear}</Text>
        <Text style={styles.line}>
          💪 Strength: <Text style={{ color: strengthColor(hive.strength), fontWeight: 'bold' }}>{hive.strength}</Text>
        </Text>
        <Text style={styles.line}>🍯 Honey harvested: {totalHoney.toFixed(1)} kg</Text>
      </Card>

      <Text style={styles.section}>Inspections ({hiveInspections.length})</Text>
      <FlatList
        data={hiveInspections}
        keyExtractor={(i) => i.id}
        ListEmptyComponent={<Text style={styles.empty}>No inspections yet. Tap "Inspect" above.</Text>}
        renderItem={({ item }) => (
          <Card style={{ borderLeftColor: item.varroa >= 3 ? colors.danger : colors.ok }}>
            <Text style={styles.bold}>{item.date}  ·  {item.mood}</Text>
            <Text style={styles.line}>
              Brood frames: {item.broodFrames}  ·  Varroa: {item.varroa}/100  ·  Queen: {item.queenSeen ? 'seen ✅' : 'not seen ❌'}
            </Text>
            {!!item.notes && <Text style={styles.notes}>{item.notes}</Text>}
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream, padding: 14 },
  paramsBox: { backgroundColor: colors.brown, borderRadius: 10, padding: 10, marginBottom: 12 },
  paramsTitle: { color: colors.honey, fontWeight: 'bold', marginBottom: 4 },
  mono: { color: '#fff', fontFamily: 'monospace', fontSize: 12 },
  big: { fontSize: 20, fontWeight: 'bold', color: colors.text, marginBottom: 6 },
  line: { color: colors.text, marginTop: 3 },
  bold: { fontWeight: 'bold', color: colors.text },
  notes: { color: colors.muted, fontStyle: 'italic', marginTop: 4 },
  section: { fontSize: 16, fontWeight: 'bold', color: colors.text, marginBottom: 8 },
  empty: { color: colors.muted, textAlign: 'center', marginTop: 20 },
});
