import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from './src/screens/login/LoginScreen';

const Stack = createNativeStackNavigator();

const App = () => (
 <NavigationContainer>
   <Stack.Navigator initialRouteName="Login" screenOptions={{headerShown: false}}>
     <Stack.Screen name="Login" component={LoginScreen} />
   </Stack.Navigator>
 </NavigationContainer>
);
export default App;