import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {useAuth} from '../auth/AuthProvider';
import AppNavigator from './AppNavigator';
import AuthNavigator from './AuthNavigator';

function SplashScreen() {
  return null;
}

export default function RootNavigator() {
  const {
    isAuthenticated,
    loading,
  } = useAuth();

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <AppNavigator />
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
}