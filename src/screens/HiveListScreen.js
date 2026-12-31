import React, { useLayoutEffect } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useApiary } from '../context/ApiaryContext';
import { HeaderButton } from '../components/HeaderButtons';
import { Card, strengthColor } from '../components/ui';
import { colors } from '../theme';

export default function HiveListScreen({ navigation }) {
  const { hives, inspections } = useApiary();

  // HEADER BUTTON: "+" navigates to the AddHive screen
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <HeaderButton icon="add-circle" onPress={() => navigation.navigate('AddHive')} />
      ),
    });
  }, [navigation]);

  const renderHive = ({ item }) => {
    const count = inspections.filter((i) => i.hiveId === item.id).length;
    return (
      <Pressable
        // ROUTE PARAMS: send hive id + name to the detail screen
        onPress={() =>
          navigation.navigate('HiveDetail', {
            hiveId: item.id,
            hiveName: item.name,
            location: item.location,
          })
        }
      >
        <Card>
          <View style={styles.row}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={[styles.badge, { backgroundColor: strengthColor(item.strength) }]}>
              {item.strength}
            </Text>
          </View>
          <Text style={styles.sub}>📍 {item.location}  ·  {item.breed}</Text>
          <Text style={styles.sub}>👑 Queen {item.queenYear}  ·  {count} inspection(s)</Text>
        </Card>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.summary}>{hives.length} hives registered · tap a hive for details</Text>
      <FlatList data={hives} keyExtractor={(h) => h.id} renderItem={renderHive} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream, padding: 14 },
  summary: { color: colors.muted, marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontSize: 18, fontWeight: 'bold', color: colors.text },
  badge: { color: '#fff', paddingHorizontal: 10, paddingVertical: 2, borderRadius: 10, overflow: 'hidden', fontSize: 12 },
  sub: { color: colors.muted, marginTop: 4 },
});
