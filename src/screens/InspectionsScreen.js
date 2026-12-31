import React, { useLayoutEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useApiary } from '../context/ApiaryContext';
import { HeaderButton } from '../components/HeaderButtons';
import { Card } from '../components/ui';
import { colors } from '../theme';

export default function InspectionsScreen({ navigation }) {
  const { inspections, getHive } = useApiary();
  const [newestFirst, setNewestFirst] = useState(true);

  // HEADER BUTTON: toggles sort order (updates what's displayed)
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <HeaderButton
          icon={newestFirst ? 'arrow-down' : 'arrow-up'}
          label={newestFirst ? 'Newest' : 'Oldest'}
          onPress={() => setNewestFirst((v) => !v)}
        />
      ),
    });
  }, [navigation, newestFirst]);

  const sorted = [...inspections].sort((a, b) =>
    newestFirst ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)
  );

  // Navigate ACROSS navigators: from this tab into the Stack inside "HivesTab",
  // passing params to the nested HiveDetail screen.
  const openHive = (hive) =>
    navigation.navigate('HivesTab', {
      screen: 'HiveDetail',
      params: { hiveId: hive.id, hiveName: hive.name, location: hive.location },
    });

  return (
    <View style={styles.container}>
      <FlatList
        data={sorted}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => {
          const hive = getHive(item.hiveId);
          return (
            <Pressable onPress={() => hive && openHive(hive)}>
              <Card>
                <Text style={styles.title}>{hive?.name ?? 'Unknown hive'}</Text>
                <Text style={styles.sub}>{item.date} · {item.mood} · Varroa {item.varroa}/100</Text>
                <Text style={styles.link}>Open hive →</Text>
              </Card>
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream, padding: 14 },
  title: { fontSize: 16, fontWeight: 'bold', color: colors.text },
  sub: { color: colors.muted, marginTop: 4 },
  link: { color: colors.honeyDark, marginTop: 6, fontWeight: '600' },
});
