import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './src/screens/LoginScreen';
import ForgotPasswordScreen from './src/screens/ForgotPasswordScreen';
import ConfirmationSentScreen from './src/screens/ConfirmationSentScreen';
import ProductListScreen from './src/screens/ProductListScreen';

export type RootStackParamList = {
  Login: undefined;
  ForgotPassword: undefined;
  ConfirmationSent: undefined;
  ProductList: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function App(): React.JSX.Element {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#2C4A5E" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            contentStyle: { backgroundColor: '#2C4A5E' },
          }}
        >
          <Stack.Screen
            name="Login"
            component={LoginScreen}
          />
          <Stack.Screen
            name="ForgotPassword"
            component={ForgotPasswordScreen}
          />
          <Stack.Screen
            name="ConfirmationSent"
            component={ConfirmationSentScreen}
          />
          <Stack.Screen
            name="ProductList"
            component={ProductListScreen}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

export default App;