
import React, { useEffect } from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

import { useDispatch, useSelector } from 'react-redux';

import {
  fetchWeather,
  toggleFavorite,
} from '../store';

import {
  getWeatherInfo,
  formatTemp,
  formatTime,
  formatDate,
} from '../utils/weather';

export default function HomeScreen({ navigation }) {
  const dispatch = useDispatch();

  const {
    selectedCity,
    favorites,
    weather,
    unit,
    loading,
    error,
  } = useSelector((state) => state.weather);

  useEffect(() => {
    dispatch(fetchWeather(selectedCity));
  }, [dispatch, selectedCity.id]);

  const current = weather?.current;
  const daily = weather?.daily;
  const hourly = weather?.hourly;

  const info = getWeatherInfo(
    current?.weather_code,
    current?.is_day === 1
  );

  const isFavorite = favorites.some(
    (city) => city.id === selectedCity.id
  );

  const currentHour = current?.time?.slice(0, 13);

  const foundHour = hourly?.time?.findIndex(
    (time) => time.slice(0, 13) === currentHour
  ) ?? 0;

  const startHour = Math.max(0, foundHour);

  const hours = hourly?.time
    ?.slice(startHour, startHour + 12)
    .map((time, index) => ({
      time,
      temp: hourly.temperature_2m[startHour + index],
      rain:
        hourly.precipitation_probability[
          startHour + index
        ],
      code: hourly.weather_code[startHour + index],
    })) || [];

  const refresh = () => {
    dispatch(fetchWeather(selectedCity));
  };

  const openSearch = () => {
    navigation.navigate('CitySearch');
  };

  const openForecast = () => {
    navigation.navigate('ForecastDetails');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={loading}
          onRefresh={refresh}
        />
      }
    >
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={styles.small}>
            ПРОГНОЗ ПОГОДИ
          </Text>

          <Text style={styles.city}>
            {selectedCity.name}
          </Text>

          <Text style={styles.country}>
            {selectedCity.country}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={() =>
            dispatch(toggleFavorite(selectedCity))
          }
        >
          <Ionicons
            name={isFavorite ? 'star' : 'star-outline'}
            size={23}
            color="#F59E0B"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={openSearch}
        >
          <Ionicons
            name="search"
            size={23}
            color="#2563EB"
          />
        </TouchableOpacity>
      </View>

      {loading && !weather && (
        <ActivityIndicator
          size="large"
          color="#2563EB"
          style={{ marginTop: 70 }}
        />
      )}

      {error && (
        <View style={styles.card}>
          <Text style={styles.error}>
            {error}
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={refresh}
          >
            <Text style={styles.buttonText}>
              Спробувати ще раз
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {current && (
        <>
          <View style={styles.hero}>
            <Ionicons
              name={info.icon}
              size={75}
              color="white"
            />

            <Text style={styles.mainTemp}>
              {formatTemp(
                current.temperature_2m,
                unit
              )}
            </Text>

            <Text style={styles.description}>
              {info.label}
            </Text>

            <Text style={styles.feels}>
              Відчувається як{' '}
              {formatTemp(
                current.apparent_temperature,
                unit
              )}
            </Text>

            <View style={styles.metrics}>
              <View style={styles.metric}>
                <Ionicons
                  name="water-outline"
                  size={25}
                  color="white"
                />

                <Text style={styles.metricValue}>
                  {current.relative_humidity_2m}%
                </Text>

                <Text style={styles.metricLabel}>
                  Вологість
                </Text>
              </View>

              <View style={styles.metric}>
                <Ionicons
                  name="flag-outline"
                  size={25}
                  color="white"
                />

                <Text style={styles.metricValue}>
                  {Math.round(
                    current.wind_speed_10m
                  )} км/год
                </Text>

                <Text style={styles.metricLabel}>
                  Вітер
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>
              Погодинний прогноз
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              {hours.map((item) => (
                <View
                  style={styles.hour}
                  key={item.time}
                >
                  <Text style={styles.hourTime}>
                    {formatTime(item.time)}
                  </Text>

                  <Ionicons
                    name={getWeatherInfo(item.code).icon}
                    size={25}
                    color="#2563EB"
                  />

                  <Text style={styles.hourTemp}>
                    {formatTemp(item.temp, unit)}
                  </Text>

                  <Text style={styles.rain}>
                    {item.rain ?? '—'}%
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>
              Прогноз на 7 днів
            </Text>

            {daily?.time.slice(0, 7).map(
              (date, index) => (
                <View
                  key={date}
                  style={styles.dayRow}
                >
                  <Text style={styles.dayName}>
                    {formatDate(date)}
                  </Text>

                  <Ionicons
                    name={
                      getWeatherInfo(
                        daily.weather_code[index]
                      ).icon
                    }
                    size={23}
                    color="#2563EB"
                  />

                  <Text style={styles.dayTemp}>
                    {formatTemp(
                      daily.temperature_2m_min[index],
                      unit
                    )}
                    {' / '}
                    {formatTemp(
                      daily.temperature_2m_max[index],
                      unit
                    )}
                  </Text>
                </View>
              )
            )}

            <TouchableOpacity
              style={styles.button}
              onPress={openForecast}
            >
              <Text style={styles.buttonText}>
                Переглянути детальніше
              </Text>

              <Ionicons
                name="arrow-forward"
                size={19}
                color="white"
              />
            </TouchableOpacity>
          </View>
        </>
      )}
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

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 20,
  },

  small: {
    fontSize: 11,
    letterSpacing: 1.5,
    fontWeight: '800',
    color: '#2563EB',
  },

  city: {
    fontSize: 30,
    fontWeight: '900',
    color: '#172B4D',
    marginTop: 5,
  },

  country: {
    color: '#71809B',
    marginTop: 4,
  },

  iconButton: {
    backgroundColor: 'white',
    width: 43,
    height: 43,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  hero: {
    backgroundColor: '#3478EA',
    borderRadius: 28,
    padding: 25,
    alignItems: 'center',
    marginBottom: 18,
  },

  mainTemp: {
    fontSize: 83,
    fontWeight: '300',
    color: 'white',
  },

  description: {
    color: 'white',
    fontSize: 23,
    fontWeight: '800',
  },

  feels: {
    color: '#DCE8FF',
    marginTop: 7,
  },

  metrics: {
    flexDirection: 'row',
    marginTop: 28,
    borderTopWidth: 1,
    borderTopColor: '#82ACF8',
    paddingTop: 20,
    width: '100%',
  },

  metric: {
    alignItems: 'center',
    flex: 1,
    gap: 6,
  },

  metricValue: {
    fontSize: 16,
    fontWeight: '800',
    color: 'white',
  },

  metricLabel: {
    color: '#DCE8FF',
    fontSize: 13,
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 23,
    padding: 18,
    marginBottom: 17,
  },

  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#172B4D',
    marginBottom: 16,
  },

  hour: {
    alignItems: 'center',
    width: 72,
    gap: 10,
    paddingVertical: 10,
  },

  hourTime: {
    color: '#71809B',
    fontSize: 12,
  },

  hourTemp: {
    color: '#172B4D',
    fontSize: 18,
    fontWeight: '800',
  },

  rain: {
    color: '#2563EB',
    fontSize: 12,
  },

  dayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#E4EAF5',
  },

  dayName: {
    flex: 1,
    color: '#172B4D',
    fontWeight: '600',
  },

  dayTemp: {
    width: 115,
    textAlign: 'right',
    color: '#172B4D',
    fontWeight: '800',
  },

  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 14,
    marginTop: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 9,
  },

  buttonText: {
    color: 'white',
    fontWeight: '800',
    fontSize: 14,
  },

  error: {
    color: '#DC2626',
    textAlign: 'center',
  },

  footer: {
    textAlign: 'center',
    color: '#71809B',
    marginTop: 7,
    fontSize: 12,
  },
});
