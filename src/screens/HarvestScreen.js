import React, { useLayoutEffect } from 'react';
import { View, Text, FlatList, Alert, StyleSheet } from 'react-native';
import { useApiary } from '../context/ApiaryContext';
import { HeaderButton } from '../components/HeaderButtons';
import { Card } from '../components/ui';
import { colors } from '../theme';

const PRICE_PER_KG = 3000; // PKR, rough market price of Sidr honey

export default function HarvestScreen({ navigation }) {
  const { harvests, getHive } = useApiary();
  const totalKg = harvests.reduce((s, h) => s + h.kg, 0);

  // HEADER BUTTON: shows a summary alert computed from data
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <HeaderButton
          icon="stats-chart"
          onPress={() =>
            Alert.alert(
              'Season summary',
              `Total honey: ${totalKg.toFixed(1)} kg\nEstimated value: Rs ${(totalKg * PRICE_PER_KG).toLocaleString()}`
            )
          }
        />
      ),
    });
  }, [navigation, totalKg]);

  return (
    <View style={styles.container}>
      <Card style={{ borderLeftColor: colors.brown }}>
        <Text style={styles.total}>{totalKg.toFixed(1)} kg</Text>
        <Text style={styles.sub}>harvested this season</Text>
      </Card>
      <FlatList
        data={harvests}
        keyExtractor={(h) => h.id}
        renderItem={({ item }) => (
          <Card>
            <Text style={styles.title}>{item.type} — {item.kg} kg</Text>
            <Text style={styles.sub}>{getHive(item.hiveId)?.name} · {item.date}</Text>
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream, padding: 14 },
  total: { fontSize: 28, fontWeight: 'bold', color: colors.honeyDark },
  title: { fontWeight: 'bold', color: colors.text },
  sub: { color: colors.muted, marginTop: 4 },
});
