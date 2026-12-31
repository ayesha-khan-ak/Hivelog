import React from 'react';
import { ScrollView, Text, StyleSheet } from 'react-native';
import { Card } from '../components/ui';
import { colors } from '../theme';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <Card>
        <Text style={styles.h}>HiveLog 🐝</Text>
        <Text style={styles.p}>
          A field app for beekeepers to track hives, log inspections (brood, queen, varroa mites)
          and record honey harvests. Built for small apiaries in KP such as Karak and Swat.
        </Text>
      </Card>
      <Card>
        <Text style={styles.h}>Navigation structure</Text>
        <Text style={styles.mono}>
{`Drawer
 ├─ Apiary  → Bottom Tabs
 │   ├─ Hives → Stack
 │   │   ├─ HiveList
 │   │   ├─ HiveDetail
 │   │   ├─ AddInspection (modal)
 │   │   └─ AddHive (modal)
 │   ├─ Inspections
 │   └─ Alerts
 ├─ Harvest Log
 └─ About`}
        </Text>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream, padding: 14 },
  h: { fontSize: 18, fontWeight: 'bold', color: colors.text, marginBottom: 6 },
  p: { color: colors.text, lineHeight: 20 },
  mono: { fontFamily: 'monospace', fontSize: 12, color: colors.text },
});
