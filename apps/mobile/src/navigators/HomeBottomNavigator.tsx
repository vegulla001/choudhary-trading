import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import EmployeeDashboard from '../screens/home/EmployeeDashboard';
import CreateTrip from '../screens/trips/CreateTripScreen';
import { TabParamList, User } from '../utils/Types';
import AdminDashboard from '../screens/home/AdminDashboard';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

const Tab = createBottomTabNavigator<TabParamList>();

export function MyTabs({ user }: { user: User }) {
  return (
    <Tab.Navigator screenOptions={{headerShown: false}}>
      <Tab.Screen
        name="Home"
        component={user?.role === "OPERATOR" ? EmployeeDashboard : AdminDashboard}
        options={{
            tabBarIcon: s => <MaterialDesignIcons name='home' size={s.size} />
        }}
        initialParams={{ user }}
      />

      <Tab.Screen
        name="Trips"
        options={{
            tabBarIcon: s => <MaterialDesignIcons name='truck' size={s.size} />
        }}
        component={CreateTrip}
      />
    </Tab.Navigator>
  );
}