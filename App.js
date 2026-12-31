// Gesture handler must be imported first (required by the Drawer navigator)
import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { ApiaryProvider } from './src/context/ApiaryContext';
import RootDrawer from './src/navigation/RootDrawer';

export default function App() {
  return (
    <ApiaryProvider>
      <NavigationContainer>
        <RootDrawer />
      </NavigationContainer>
      <StatusBar style="light" />
    </ApiaryProvider>
  );
}
