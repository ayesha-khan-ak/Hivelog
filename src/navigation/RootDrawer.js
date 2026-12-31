import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import MainTabs from './MainTabs';
import HarvestScreen from '../screens/HarvestScreen';
import AboutScreen from '../screens/AboutScreen';
import { colors, headerStyle } from '../theme';

// LEVEL 1: Drawer navigator (the outermost navigator)
//   ├── Apiary       -> MainTabs (Tab navigator)
//   ├── Harvest Log  -> HarvestScreen
//   └── About        -> AboutScreen
const Drawer = createDrawerNavigator();

export default function RootDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        ...headerStyle,
        drawerActiveTintColor: colors.brown,
        drawerActiveBackgroundColor: colors.honey,
        drawerStyle: { backgroundColor: colors.cream },
      }}
    >
      <Drawer.Screen
        name="Apiary"
        component={MainTabs}
        options={{
          // Hide drawer header: the inner Stack/Tab screens draw their own headers
          headerShown: false,
          drawerIcon: ({ color, size }) => <Ionicons name="grid" color={color} size={size} />,
        }}
      />
      <Drawer.Screen
        name="Harvest"
        component={HarvestScreen}
        options={{
          title: 'Honey Harvest Log', // custom header title
          drawerLabel: 'Harvest Log',
          drawerIcon: ({ color, size }) => <Ionicons name="flask" color={color} size={size} />,
        }}
      />
      <Drawer.Screen
        name="About"
        component={AboutScreen}
        options={{
          title: 'About HiveLog',
          headerStyle: { backgroundColor: colors.honey }, // different header color on this screen
          headerTintColor: colors.brown,
          drawerIcon: ({ color, size }) => <Ionicons name="information-circle" color={color} size={size} />,
        }}
      />
    </Drawer.Navigator>
  );
}
