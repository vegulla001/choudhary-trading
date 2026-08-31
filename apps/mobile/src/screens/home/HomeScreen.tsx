import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import AdminDashboard from './AdminDashboard';
import EmployeeDashboard from './EmployeeDashboard';
import { User } from '../../utils/Types';
import { useAuth } from '../../auth/AuthProvider';
import { MyTabs } from '../../navigators/HomeBottomNavigator';

const HomeScreen = () => {
  const { user } = useAuth();

  if (user?.role === 'ADMIN' || user?.role === "MANAGER" || user?.role === "OPERATOR") {
    return <MyTabs user={user} />;
  }

  return (
    <View style={styles.errorContainer}>
      <Text>Invalid user role</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;