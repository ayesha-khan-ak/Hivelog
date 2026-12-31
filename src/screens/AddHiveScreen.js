import React, { useLayoutEffect, useState } from 'react';
import { ScrollView, Alert, StyleSheet } from 'react-native';
import { useApiary } from '../context/ApiaryContext';
import { HeaderButton } from '../components/HeaderButtons';
import { Label, Input, Chips } from '../components/ui';
import { colors } from '../theme';

export default function AddHiveScreen({ navigation }) {
  const { addHive } = useApiary();
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [breed, setBreed] = useState('Apis mellifera');
  const [strength, setStrength] = useState('Medium');

  const save = () => {
    if (!name.trim() || !location.trim()) {
      Alert.alert('Missing data', 'Hive name and location are required.');
      return;
    }
    addHive({ name: name.trim(), location: location.trim(), breed, strength, queenYear: new Date().getFullYear() });
    Alert.alert('Hive added', `${name} is now in your apiary.`);
    navigation.goBack();
  };

  // HEADER BUTTON: Save updates the shared hive list
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => <HeaderButton icon="save" label="Save" onPress={save} />,
    });
  });

  return (
    <ScrollView style={styles.container}>
      <Label>Hive name</Label>
      <Input value={name} onChangeText={setName} placeholder="e.g. Sidr Hive 04" />
      <Label>Location</Label>
      <Input value={location} onChangeText={setLocation} placeholder="e.g. Karak" />
      <Label>Bee species</Label>
      <Chips options={['Apis mellifera', 'Apis cerana']} value={breed} onChange={setBreed} />
      <Label>Colony strength</Label>
      <Chips options={['Strong', 'Medium', 'Weak']} value={strength} onChange={setStrength} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream, padding: 16 },
});
