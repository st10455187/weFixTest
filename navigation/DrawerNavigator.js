import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import BottomTabNavigator from './BottomTabNavigator';
import ReportsScreen from '../screens/ReportsScreen';
import VolunteerScreen from '../screens/VolunteerScreen';
import AccountScreen from '../screens/AccountScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: false }}>
      <Drawer.Screen name="Home" component={BottomTabNavigator} />
      <Drawer.Screen name="Reports" component={ReportsScreen} />
      <Drawer.Screen name="Volunteer" component={VolunteerScreen} />
      <Drawer.Screen name="Account" component={AccountScreen} />
    </Drawer.Navigator>
  );
}
