import React, { useLayoutEffect } from 'react';
import { View, Text, FlatList, Pressable, Alert, StyleSheet } from 'react-native';
import { useApiary } from '../context/ApiaryContext';
import { HeaderButton } from '../components/HeaderButtons';
import { Card } from '../components/ui';
import { colors } from '../theme';

export default function AlertsScreen({ navigation }) {
  const { alerts, getHive } = useApiary();

  // HEADER BUTTON: shows an Alert explaining the rules
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <HeaderButton
          icon="help-circle"
          onPress={() =>
            Alert.alert(
              'How alerts work',
              '• Varroa 3+ mites per 100 bees → treatment needed\n• Queen not seen → check for eggs\n• Weak colony → consider feeding'
            )
          }
        />
      ),
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={alerts}
        keyExtractor={(a) => a.id}
        ListEmptyComponent={<Text style={styles.empty}>All colonies healthy 🐝</Text>}
        renderItem={({ item }) => {
          const hive = getHive(item.hiveId);
          return (
            <Pressable
              onPress={() =>
                hive &&
                navigation.navigate('HivesTab', {
                  screen: 'HiveDetail',
                  params: { hiveId: hive.id, hiveName: hive.name, location: hive.location },
                })
              }
            >
              <Card style={{ borderLeftColor: item.level === 'danger' ? colors.danger : colors.warn }}>
                <Text style={styles.text}>{item.level === 'danger' ? '🔴' : '🟠'} {item.text}</Text>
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
  text: { color: colors.text },
  empty: { textAlign: 'center', marginTop: 40, color: colors.muted },
});
