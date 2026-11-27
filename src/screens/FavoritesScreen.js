
import React from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';

import { useDispatch, useSelector } from 'react-redux';

import {
  setCity,
  toggleFavorite,
} from '../store';

export default function FavoritesScreen({ navigation }) {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.weather.favorites
  );

  const openCity = (city) => {
    dispatch(setCity(city));
    navigation.navigate('Головна');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Обрані міста
        </Text>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('CitySearch')}
        >
          <Ionicons
            name="add"
            size={25}
            color="#2563EB"
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitle}>
        Міста, які ви зберегли
      </Text>

      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Обраних міст поки немає.
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <TouchableOpacity
              style={styles.cityButton}
              onPress={() => openCity(item)}
            >
              <Ionicons
                name="location"
                size={24}
                color="#2563EB"
              />

              <View style={{ flex: 1 }}>
                <Text style={styles.cityName}>
                  {item.name}
                </Text>

                <Text style={styles.country}>
                  {item.country}
                </Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() =>
                dispatch(toggleFavorite(item))
              }
            >
              <Ionicons
                name="trash-outline"
                color="#DC2626"
                size={22}
              />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FD',
    padding: 18,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  title: {
    fontSize: 27,
    fontWeight: '900',
    color: '#172B4D',
  },

  subtitle: {
    color: '#71809B',
    marginTop: 8,
    marginBottom: 20,
  },

  addButton: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },

  item: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    marginBottom: 12,
  },

  cityButton: {
    flex: 1,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  cityName: {
    fontSize: 17,
    fontWeight: '800',
    color: '#172B4D',
  },

  country: {
    color: '#71809B',
    marginTop: 4,
  },

  deleteButton: {
    padding: 17,
  },

  empty: {
    textAlign: 'center',
    marginTop: 35,
    color: '#71809B',
  },
});
