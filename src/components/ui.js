import React from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme';

export const Card = ({ children, style }) => <View style={[styles.card, style]}>{children}</View>;

export const Label = ({ children }) => <Text style={styles.label}>{children}</Text>;

export const Input = ({ style, ...props }) => (
  <TextInput placeholderTextColor={colors.muted} style={[styles.input, style]} {...props} />
);

// Row of selectable chips (e.g. Calm / Defensive)
export function Chips({ options, value, onChange }) {
  return (
    <View style={styles.chips}>
      {options.map((opt) => (
        <Pressable
          key={opt}
          onPress={() => onChange(opt)}
          style={[styles.chip, value === opt && styles.chipActive]}
        >
          <Text style={[styles.chipText, value === opt && styles.chipTextActive]}>{opt}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export const strengthColor = (s) =>
  s === 'Strong' ? colors.ok : s === 'Medium' ? colors.warn : colors.danger;

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card, borderRadius: 12, padding: 14, marginBottom: 12,
    borderLeftWidth: 5, borderLeftColor: colors.honey,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, elevation: 2,
  },
  label: { fontWeight: '600', color: colors.text, marginTop: 14, marginBottom: 6 },
  input: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#E3D6BC',
    borderRadius: 8, padding: 10, color: colors.text,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: colors.honey },
  chipActive: { backgroundColor: colors.honey },
  chipText: { color: colors.honeyDark },
  chipTextActive: { color: colors.brown, fontWeight: 'bold' },
});
