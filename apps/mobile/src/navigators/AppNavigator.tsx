import React from 'react';
import {createNativeStackNavigator, NativeStackNavigationProp} from '@react-navigation/native-stack';
import HomeScreen from '../screens/home/HomeScreen';
import CreateTrip from '../screens/trips/CreateTripScreen';

export type AppStackParamList = {
  Home: undefined;
  CreateTrip: undefined;
};

const Stack = createNativeStackNavigator<AppStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Home',
        }}
      />
      <Stack.Screen
        name='CreateTrip'
        component={CreateTrip}
        options={{
          title: "Create Trip"
        }}
      />
    </Stack.Navigator>
  );
}