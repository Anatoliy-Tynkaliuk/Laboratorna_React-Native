
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { useDispatch, useSelector } from 'react-redux';

import { setUnit } from '../store';

export default function SettingsScreen() {
  const dispatch = useDispatch();

  const unit = useSelector(
    (state) => state.weather.unit
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>
        Налаштування
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Одиниця температури
        </Text>

        <Text style={styles.description}>
          Виберіть, як відображати температуру
        </Text>

        <View style={styles.buttons}>
          <TouchableOpacity
            style={[
              styles.button,
              unit === 'C' && styles.active,
            ]}
            onPress={() => dispatch(setUnit('C'))}
          >
            <Text
              style={[
                styles.buttonText,
                unit === 'C' && styles.activeText,
              ]}
            >
              °C Цельсій
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.button,
              unit === 'F' && styles.active,
            ]}
            onPress={() => dispatch(setUnit('F'))}
          >
            <Text
              style={[
                styles.buttonText,
                unit === 'F' && styles.activeText,
              ]}
            >
              °F Фаренгейт
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Про застосунок
        </Text>

        <Text style={styles.description}>
          Weather App — мобільний застосунок
          на React Native, Expo та Redux Toolkit.
        </Text>

        <Text style={styles.description}>
          Підтримує прогноз на 7,10,30 днів,
          пошук міст та збереження обраного.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FD',
  },

  content: {
    padding: 18,
  },

  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#172B4D',
    marginBottom: 23,
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
  },

  label: {
    fontSize: 18,
    fontWeight: '800',
    color: '#172B4D',
    marginBottom: 10,
  },

  description: {
    color: '#71809B',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 12,
  },

  buttons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
  },

  button: {
    flex: 1,
    padding: 14,
    alignItems: 'center',
    borderRadius: 13,
    backgroundColor: '#EAF1FF',
  },

  active: {
    backgroundColor: '#2563EB',
  },

  buttonText: {
    color: '#172B4D',
    fontWeight: '800',
  },

  activeText: {
    color: 'white',
  },
});
