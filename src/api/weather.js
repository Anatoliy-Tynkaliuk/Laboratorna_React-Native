
async function getJSON(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Помилка HTTP: ${response.status}`);
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.reason || 'Помилка API');
  }

  return data;
}

// Пошук міст
export async function searchCities(query) {
  if (query.trim().length < 2) return [];

  const url =
    'https://geocoding-api.open-meteo.com/v1/search' +
    '?name=' + encodeURIComponent(query.trim()) +
    '&count=10&language=uk&format=json';

  const data = await getJSON(url);

  return (data.results || []).map((city) => ({
    id: String(city.id),
    name: city.name,
    country: city.country || '',
    region: city.admin1 || '',
    latitude: city.latitude,
    longitude: city.longitude,
  }));
}

// Звичайний прогноз на 10 днів
export async function getWeather(city) {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),

    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'weather_code',
      'wind_speed_10m',
      'is_day',
    ].join(','),

    hourly: [
      'temperature_2m',
      'precipitation_probability',
      'weather_code',
    ].join(','),

    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_probability_max',
      'sunrise',
      'sunset',
    ].join(','),

    timezone: 'auto',
    forecast_days: '10',
  });

  return getJSON(
    `https://api.open-meteo.com/v1/forecast?${params}`
  );
}

// Довгостроковий прогноз на 30 днів
export async function getWeather30(city) {
  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),

    daily: [
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_sum',
    ].join(','),

    models: 'ecmwf_seasonal_ensemble_mean_seamless',
    timezone: 'auto',
    forecast_days: '30',
  });

  const data = await getJSON(
    'https://seasonal-api.open-meteo.com/v1/seasonal?' +
      params.toString()
  );

  if (!data.daily?.time?.length) {
    throw new Error('30-денний прогноз недоступний');
  }

  return data;
}
