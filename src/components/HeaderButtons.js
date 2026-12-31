import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { colors } from '../theme';

// Generic button for the navigation header (icon and/or label)
export function HeaderButton({ icon, label, onPress }) {
  return (
    <Pressable onPress={onPress} hitSlop={10} style={styles.btn}>
      {icon && <Ionicons name={icon} size={24} color={colors.honey} />}
      {label && <Text style={styles.label}>{label}</Text>}
    </Pressable>
  );
}

// Opens the drawer from screens nested inside Tabs/Stack.
// DrawerActions bubble up to the nearest Drawer navigator.
export function MenuButton() {
  const navigation = useNavigation();
  return (
    <HeaderButton
      icon="menu"
      onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
    />
  );
}

const styles = StyleSheet.create({
  btn: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8 },
  label: { color: colors.honey, fontWeight: 'bold', fontSize: 16, marginLeft: 4 },
});
