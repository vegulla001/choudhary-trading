import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import AdminDashboard from './AdminDashboard';
import EmployeeDashboard from './EmployeeDashboard';
import { User } from '../../utils/Types';
import { useAuth } from '../../auth/AuthProvider';

const HomeScreen = () => {
  const { user } = useAuth();

  if (user?.role === 'ADMIN' || user?.role === "MANAGER") {
    return <AdminDashboard user={user} />;
  }

  if (user?.role === 'OPERATOR') {
    return <EmployeeDashboard user={user} />;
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