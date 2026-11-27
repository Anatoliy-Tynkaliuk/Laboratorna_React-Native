
import React, { useEffect, useState } from 'react';

import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

import { useDispatch, useSelector } from 'react-redux';

import { fetchWeather30 } from '../store';

import {
  formatTemp,
  formatDate,
  formatTime,
  getWeatherInfo,
} from '../utils/weather';

export default function ForecastDetailsScreen() {
  const dispatch = useDispatch();

  const [selectedDays, setSelectedDays] = useState(7);

  const {
    selectedCity,
    weather,
    weather30,
    unit,
    loading30,
    error30,
  } = useSelector((state) => state.weather);

  const isLong = selectedDays === 30;

  useEffect(() => {
    if (isLong && !weather30 && !loading30 && !error30) {
      dispatch(fetchWeather30(selectedCity));
    }
  }, [
    isLong,
    weather30,
    loading30,
    error30,
    selectedCity.id,
    dispatch,
  ]);

  const daily = isLong
    ? weather30?.daily
    : weather?.daily;

  const dates = daily?.time?.slice(0, selectedDays) || [];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.heading}>
        {selectedCity.name}
      </Text>

      <Text style={styles.subtitle}>
        Виберіть період прогнозу
      </Text>

      <View style={styles.tabs}>
        {[7, 10, 30].map((days) => (
          <TouchableOpacity
            key={days}
            onPress={() => setSelectedDays(days)}
            style={[
              styles.tab,
              selectedDays === days && styles.activeTab,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                selectedDays === days &&
                  styles.activeTabText,
              ]}
            >
              {days} днів
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {isLong && (
        <View style={styles.notice}>
          <Ionicons
            name="information-circle-outline"
            size={23}
            color="#A66B16"
          />

          <Text style={styles.noticeText}>
            Орієнтовний довгостроковий прогноз.
            Сезонна модель дає приблизні
            температури та опади. Точність
            для окремих днів обмежена.
          </Text>
        </View>
      )}

      {isLong && loading30 && (
        <ActivityIndicator
          size="large"
          color="#2563EB"
          style={{ marginTop: 40 }}
        />
      )}

      {isLong && error30 && (
        <View style={styles.card}>
          <Text style={styles.error}>
            {error30}
          </Text>

          <TouchableOpacity
            style={styles.retry}
            onPress={() =>
              dispatch(fetchWeather30(selectedCity))
            }
          >
            <Text style={styles.retryText}>
              Повторити запит
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {!(isLong && (loading30 || error30)) &&
        dates.map((date, index) => {
          const min =
            daily.temperature_2m_min?.[index];

          const max =
            daily.temperature_2m_max?.[index];

          const info = !isLong
            ? getWeatherInfo(daily.weather_code[index])
            : null;

          return (
            <View
              style={styles.card}
              key={date}
            >
              <View style={styles.cardHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.date}>
                    {formatDate(date)}
                  </Text>

                  <Text style={styles.description}>
                    {isLong
                      ? 'Орієнтовний прогноз'
                      : info.label}
                  </Text>
                </View>

                {!isLong && (
                  <Ionicons
                    name={info.icon}
                    size={36}
                    color="#2563EB"
                  />
                )}
              </View>

              <View style={styles.tempRow}>
                <View>
                  <Text style={styles.tempLabel}>
                    Мінімальна
                  </Text>

                  <Text style={styles.minTemp}>
                    {formatTemp(min, unit)}
                  </Text>
                </View>

                <View>
                  <Text style={styles.tempLabel}>
                    Максимальна
                  </Text>

                  <Text style={styles.maxTemp}>
                    {formatTemp(max, unit)}
                  </Text>
                </View>
              </View>

              <View style={styles.line} />

              {isLong ? (
                <Text style={styles.detail}>
                  Орієнтовні опади:{' '}
                  {daily.precipitation_sum?.[index] == null
                    ? '—'
                    : daily.precipitation_sum[index].toFixed(1) +
                      ' мм'}
                </Text>
              ) : (
                <>
                  <Text style={styles.detail}>
                    Імовірність опадів:{' '}
                    {daily.precipitation_probability_max[
                      index
                    ] ?? '—'}%
                  </Text>

                  <Text style={styles.detail}>
                    Схід сонця:{' '}
                    {formatTime(daily.sunrise[index])}
                  </Text>

                  <Text style={styles.detail}>
                    Захід сонця:{' '}
                    {formatTime(daily.sunset[index])}
                  </Text>
                </>
              )}
            </View>
          );
        })}

      {!daily && !loading30 && !error30 && (
        <Text style={styles.empty}>
          Дані прогнозу недоступні.
        </Text>
      )}

      <Text style={styles.footer}>
        Джерело: Open-Meteo
      </Text>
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
    paddingBottom: 35,
  },

  heading: {
    fontSize: 28,
    color: '#172B4D',
    fontWeight: '900',
  },

  subtitle: {
    color: '#71809B',
    marginTop: 5,
    marginBottom: 20,
  },

  tabs: {
    flexDirection: 'row',
    backgroundColor: '#E6EDFB',
    padding: 5,
    borderRadius: 16,
    marginBottom: 20,
  },

  tab: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },

  activeTab: {
    backgroundColor: '#2563EB',
  },

  tabText: {
    color: '#71809B',
    fontWeight: '800',
  },

  activeTabText: {
    color: 'white',
  },

  notice: {
    backgroundColor: '#FFF3DA',
    padding: 15,
    borderRadius: 16,
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },

  noticeText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
    color: '#895C20',
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  date: {
    fontSize: 17,
    color: '#172B4D',
    fontWeight: '800',
  },

  description: {
    color: '#71809B',
    marginTop: 5,
  },

  tempRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 23,
  },

  tempLabel: {
    color: '#71809B',
    fontSize: 13,
    marginBottom: 5,
  },

  minTemp: {
    fontSize: 31,
    color: '#2563EB',
    fontWeight: '800',
  },

  maxTemp: {
    fontSize: 31,
    color: '#F97316',
    fontWeight: '800',
  },

  line: {
    borderBottomWidth: 1,
    borderBottomColor: '#E4EAF5',
    marginVertical: 15,
  },

  detail: {
    color: '#71809B',
    marginVertical: 5,
    fontSize: 14,
  },

  error: {
    color: '#DC2626',
    textAlign: 'center',
  },

  retry: {
    backgroundColor: '#2563EB',
    padding: 13,
    borderRadius: 12,
    marginTop: 14,
    alignItems: 'center',
  },

  retryText: {
    color: 'white',
    fontWeight: '800',
  },

  empty: {
    textAlign: 'center',
    color: '#71809B',
    marginTop: 25,
  },

  footer: {
    color: '#71809B',
    textAlign: 'center',
    marginTop: 15,
    fontSize: 12,
  },
});
