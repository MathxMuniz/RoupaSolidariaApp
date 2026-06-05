import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import MyDonationsScreen from '../screens/MyDonationsScreen';
import AddDonationScreen from '../screens/AddDonationScreen';
import DetailScreen from '../screens/DetailScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerStyle: {backgroundColor: '#2E7D32'},
          headerTintColor: '#fff',
          headerTitleStyle: {fontWeight: 'bold'},
        }}>
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{title: 'Doações Disponíveis'}}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{title: 'Entrar (Instituição)'}}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{title: 'Cadastrar Instituição'}}
        />
        <Stack.Screen
          name="MyDonations"
          component={MyDonationsScreen}
          options={{title: 'Minhas Doações'}}
        />
        <Stack.Screen
          name="AddDonation"
          component={AddDonationScreen}
          options={{title: 'Cadastrar Doação'}}
        />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{title: 'Detalhes'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
