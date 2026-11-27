
import React, { useEffect } from 'react';

import {
  View,
  ActivityIndicator,
} from 'react-native';

import { Provider, useDispatch, useSelector } from 'react-redux';

import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';

import { StatusBar } from 'expo-status-bar';

import {
  store,
  loadSettings,
} from './src/store';

import AppNavigator from './src/navigation/AppNavigator';

function MainApp() {
  const dispatch = useDispatch();

  const hydrated = useSelector(
    (state) => state.weather.hydrated
  );

  useEffect(() => {
    dispatch(loadSettings());
  }, [dispatch]);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#F4F7FD',
      }}
      edges={['top', 'bottom']}
    >
      <StatusBar style="dark" />

      {hydrated ? (
        <AppNavigator />
      ) : (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
          }}
        >
          <ActivityIndicator
            size="large"
            color="#2563EB"
          />
        </View>
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <MainApp />
      </SafeAreaProvider>
    </Provider>
  );
}
