import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HiveListScreen from '../screens/HiveListScreen';
import HiveDetailScreen from '../screens/HiveDetailScreen';
import AddInspectionScreen from '../screens/AddInspectionScreen';
import AddHiveScreen from '../screens/AddHiveScreen';
import { MenuButton } from '../components/HeaderButtons';
import { headerStyle } from '../theme';

// LEVEL 3: Stack navigator (nested inside the "Hives" tab)
//   HiveList -> HiveDetail -> AddInspection
//   HiveList -> AddHive
const Stack = createNativeStackNavigator();

export default function HivesStack() {
  return (
    <Stack.Navigator screenOptions={headerStyle}>
      <Stack.Screen
        name="HiveList"
        component={HiveListScreen}
        options={{
          title: 'My Apiary 🐝',
          headerLeft: () => <MenuButton />,
          // headerRight (Add hive) is set inside the screen with setOptions
        }}
      />
      <Stack.Screen
        name="HiveDetail"
        component={HiveDetailScreen}
        // Header title comes from ROUTE PARAMS
        options={({ route }) => ({ title: route.params.hiveName })}
      />
      <Stack.Screen
        name="AddInspection"
        component={AddInspectionScreen}
        options={({ route }) => ({
          title: `Inspect: ${route.params.hiveName}`,
          presentation: 'modal', // slides up like a modal on iOS
        })}
      />
      <Stack.Screen
        name="AddHive"
        component={AddHiveScreen}
        options={{ title: 'Register New Hive', presentation: 'modal' }}
      />
    </Stack.Navigator>
  );
}
