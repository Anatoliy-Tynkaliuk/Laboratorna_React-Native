
import {
  configureStore,
  createSlice,
  createAsyncThunk,
} from '@reduxjs/toolkit';

import AsyncStorage from
  '@react-native-async-storage/async-storage';

import {
  getWeather,
  getWeather30,
} from '../api/weather';

const defaultCity = {
  id: '710719',
  name: 'Чернівці',
  country: 'Україна',
  region: 'Чернівецька область',
  latitude: 48.2915,
  longitude: 25.9403,
};


export const loadSettings = createAsyncThunk(
  'weather/loadSettings',
  async () => {
    const saved = await AsyncStorage.getItem(
      'weather-settings-v2'
    );

    if (!saved) return null;

    return JSON.parse(saved);
  }
);


export const fetchWeather = createAsyncThunk(
  'weather/fetchWeather',
  async (city, { rejectWithValue }) => {
    try {
      const data = await getWeather(city);

      return {
        cityId: city.id,
        data,
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


export const fetchWeather30 = createAsyncThunk(
  'weather/fetchWeather30',
  async (city, { rejectWithValue }) => {
    try {
      const data = await getWeather30(city);

      return {
        cityId: city.id,
        data,
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const weatherSlice = createSlice({
  name: 'weather',

  initialState: {
    selectedCity: defaultCity,
    favorites: [defaultCity],

    unit: 'C',

    weather: null,
    weather30: null,

    loading: false,
    loading30: false,

    error: null,
    error30: null,

    loadedCityId: null,
    loaded30CityId: null,
    hydrated: false,
  },

  reducers: {
    setCity(state, action) {
      state.selectedCity = action.payload;

      state.weather = null;
      state.weather30 = null;

      state.loadedCityId = null;
      state.loaded30CityId = null;

      state.error = null;
      state.error30 = null;

      state.loading = false;
      state.loading30 = false;
    },

    toggleFavorite(state, action) {
      const city = action.payload;

      const exists = state.favorites.some(
        (item) => item.id === city.id
      );

      if (exists) {
        state.favorites = state.favorites.filter(
          (item) => item.id !== city.id
        );
      } else {
        state.favorites.push(city);
      }
    },

    setUnit(state, action) {
      state.unit = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(loadSettings.fulfilled, (state, action) => {
        if (action.payload) {
          state.selectedCity =
            action.payload.selectedCity || defaultCity;

          state.favorites =
            action.payload.favorites || [defaultCity];

          state.unit =
            action.payload.unit === 'F' ? 'F' : 'C';
        }

        state.hydrated = true;
      })

      .addCase(loadSettings.rejected, (state) => {
        state.hydrated = true;
      })

      .addCase(fetchWeather.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchWeather.fulfilled, (state, action) => {
        if (
          action.payload.cityId === state.selectedCity.id
        ) {
          state.weather = action.payload.data;
          state.loadedCityId = action.payload.cityId;
          state.loading = false;
        }
      })

      .addCase(fetchWeather.rejected, (state, action) => {
        if (
          action.meta.arg.id === state.selectedCity.id
        ) {
          state.loading = false;
          state.error =
            action.payload || 'Помилка мережі';
        }
      })

      .addCase(fetchWeather30.pending, (state) => {
        state.loading30 = true;
        state.error30 = null;
      })

      .addCase(fetchWeather30.fulfilled, (state, action) => {
        if (
          action.payload.cityId === state.selectedCity.id
        ) {
          state.weather30 = action.payload.data;
          state.loaded30CityId = action.payload.cityId;
          state.loading30 = false;
        }
      })

      .addCase(fetchWeather30.rejected, (state, action) => {
        if (
          action.meta.arg.id === state.selectedCity.id
        ) {
          state.loading30 = false;
          state.error30 =
            action.payload || 'Помилка мережі';
        }
      });
  },
});

export const {
  setCity,
  toggleFavorite,
  setUnit,
} = weatherSlice.actions;

export const store = configureStore({
  reducer: {
    weather: weatherSlice.reducer,
  },
});

// Збереження налаштувань
let saveTimer;

store.subscribe(() => {
  const state = store.getState().weather;

  if (!state.hydrated) return;

  clearTimeout(saveTimer);

  saveTimer = setTimeout(() => {
    AsyncStorage.setItem(
      'weather-settings',
      JSON.stringify({
        selectedCity: state.selectedCity,
        favorites: state.favorites,
        unit: state.unit,
      })
    ).catch(console.error);
  }, 300);
});
