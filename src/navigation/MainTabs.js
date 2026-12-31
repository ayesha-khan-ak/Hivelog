import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HivesStack from './HivesStack';
import InspectionsScreen from '../screens/InspectionsScreen';
import AlertsScreen from '../screens/AlertsScreen';
import { MenuButton } from '../components/HeaderButtons';
import { useApiary } from '../context/ApiaryContext';
import { colors, headerStyle } from '../theme';

// LEVEL 2: Bottom Tab navigator (nested inside the Drawer)
//   ├── HivesTab    -> HivesStack (Stack navigator)
//   ├── Inspections -> InspectionsScreen
//   └── Alerts      -> AlertsScreen
const Tab = createBottomTabNavigator();

const icons = { HivesTab: 'cube', Inspections: 'clipboard', Alerts: 'warning' };

export default function MainTabs() {
  const { alerts } = useApiary();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        ...headerStyle,
        headerLeft: () => <MenuButton />, // open drawer from tab screens
        tabBarActiveTintColor: colors.honeyDark,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.cream },
        tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} color={color} size={size} />,
      })}
    >
      <Tab.Screen
        name="HivesTab"
        component={HivesStack}
        options={{ title: 'Hives', headerShown: false }} // Stack shows its own header
      />
      <Tab.Screen
        name="Inspections"
        component={InspectionsScreen}
        options={{ title: 'Inspection History' }}
      />
      <Tab.Screen
        name="Alerts"
        component={AlertsScreen}
        options={{
          title: 'Colony Alerts',
          tabBarBadge: alerts.length > 0 ? alerts.length : undefined, // live badge
        }}
      />
    </Tab.Navigator>
  );
}
