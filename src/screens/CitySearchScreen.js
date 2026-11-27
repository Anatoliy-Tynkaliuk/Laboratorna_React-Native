
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useDispatch } from 'react-redux';

import { searchCities } from '../api/weather';
import { setCity } from '../store';

export default function CitySearchScreen({ navigation }) {
  const dispatch = useDispatch();

  const [query, setQuery] = useState('');
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const timer = setTimeout(async () => {
      if (query.trim().length < 2) {
        setCities([]);
        setLoading(false);
        setError('');
        return;
      }

      setLoading(true);
      setError('');

      try {
        const results = await searchCities(query);

        if (active) {
          setCities(results);
        }
      } catch (e) {
        if (active) {
          setCities([]);
          setError(e.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [query]);

  const chooseCity = (city) => {
    dispatch(setCity(city));

    navigation.navigate('Tabs', {
      screen: 'Головна',
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <Ionicons
          name="search"
          size={23}
          color="#2563EB"
        />

        <TextInput
          style={styles.input}
          placeholder="Введіть назву міста"
          value={query}
          onChangeText={setQuery}
          autoFocus
          autoCorrect={false}
        />

        {query.length > 0 && (
          <TouchableOpacity onPress={() => setQuery('')}>
            <Ionicons
              name="close-circle"
              size={23}
              color="#94A3B8"
            />
          </TouchableOpacity>
        )}
      </View>

      {loading && (
        <ActivityIndicator
          size="large"
          color="#2563EB"
          style={{ marginTop: 25 }}
        />
      )}

      {!!error && (
        <Text style={styles.error}>
          {error}
        </Text>
      )}

      <FlatList
        data={cities}
        keyboardShouldPersistTaps="handled"
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          !loading && !error ? (
            <Text style={styles.empty}>
              {query.trim().length < 2
                ? 'Введіть щонайменше 2 символи'
                : 'Міст не знайдено'}
            </Text>
          ) : null
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.cityItem}
            onPress={() => chooseCity(item)}
          >
            <Ionicons
              name="location-outline"
              size={25}
              color="#2563EB"
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.cityName}>
                {item.name}
              </Text>

              <Text style={styles.cityCountry}>
                {[item.region, item.country]
                  .filter(Boolean)
                  .join(', ')}
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#94A3B8"
            />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: '#F4F7FD',
  },

  searchBox: {
    backgroundColor: 'white',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 15,
  },

  input: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    color: '#172B4D',
  },

  cityItem: {
    backgroundColor: 'white',
    padding: 17,
    borderRadius: 17,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    marginBottom: 11,
  },

  cityName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#172B4D',
  },

  cityCountry: {
    fontSize: 12,
    color: '#71809B',
    marginTop: 4,
  },

  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: '#71809B',
  },

  error: {
    color: '#DC2626',
    textAlign: 'center',
    margin: 15,
  },
});
