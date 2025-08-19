import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OnboardingScreen from '../screens/Onboarding';
import LoginScreen from '../screens/Login';
import PnrScreen from '../screens/Pnr';
import HomeScreen from '../screens/Home';
import CatalogScreen from '../screens/Catalog';
import ProductScreen from '../screens/Product';
import CartScreen from '../screens/Cart';
import StationSelectScreen from '../screens/StationSelect';
import PaymentScreen from '../screens/Payment';
import OrderTrackingScreen from '../screens/OrderTracking';
import PartnerOrdersScreen from '../screens/PartnerOrders';
import RunnerOrdersScreen from '../screens/RunnerOrders';
import AdminDashboardScreen from '../screens/AdminDashboard';

export type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  PNR: undefined;
  Home: undefined;
  Catalog: { categoryId?: string } | undefined;
  Product: { skuId: string };
  Cart: undefined;
  StationSelect: undefined;
  Payment: undefined;
  OrderTracking: { orderId: string };
  PartnerOrders: undefined;
  RunnerOrders: undefined;
  AdminDashboard: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="Onboarding">
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="PNR" component={PnrScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Catalog" component={CatalogScreen} />
      <Stack.Screen name="Product" component={ProductScreen} />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="StationSelect" component={StationSelectScreen} />
      <Stack.Screen name="Payment" component={PaymentScreen} />
      <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
      <Stack.Screen name="PartnerOrders" component={PartnerOrdersScreen} />
      <Stack.Screen name="RunnerOrders" component={RunnerOrdersScreen} />
      <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
    </Stack.Navigator>
  );
}
