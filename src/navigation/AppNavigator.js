
import React from 'react';

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import Ionicons from '@expo/vector-icons/Ionicons';

import HomeScreen from '../screens/HomeScreen';
import ForecastDetailsScreen from '../screens/ForecastDetailsScreen';
import CitySearchScreen from '../screens/CitySearchScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabScreens() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#94A3B8',

        tabBarStyle: {
          height: 65,
          paddingTop: 7,
          paddingBottom: 8,
        },

        tabBarIcon: ({ color, size }) => {
          let icon = 'settings-outline';

          if (route.name === 'Головна') {
            icon = 'partly-sunny-outline';
          } else if (route.name === 'Обране') {
            icon = 'star-outline';
          }

          return (
            <Ionicons
              name={icon}
              color={color}
              size={size}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Головна"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Обране"
        component={FavoritesScreen}
      />

      <Tab.Screen
        name="Налаштування"
        component={SettingsScreen}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTintColor: '#172B4D',
          headerStyle: {
            backgroundColor: '#F4F7FD',
          },
          contentStyle: {
            backgroundColor: '#F4F7FD',
          },
        }}
      >
        <Stack.Screen
          name="Tabs"
          component={TabScreens}
          options={{
            headerShown: false,
            title: 'Назад',
          }}
        />

        <Stack.Screen
          name="CitySearch"
          component={CitySearchScreen}
          options={{ title: 'Пошук міста' }}
        />

        <Stack.Screen
          name="ForecastDetails"
          component={ForecastDetailsScreen}
          options={{ title: 'Прогноз погоди' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
