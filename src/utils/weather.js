
export function getWeatherInfo(code, isDay = true) {
  if (code === 0) {
    return {
      label: 'Ясно',
      icon: isDay ? 'sunny' : 'moon',
    };
  }

  if ([1, 2].includes(code)) {
    return {
      label: 'Мінлива хмарність',
      icon: 'partly-sunny',
    };
  }

  if (code === 3) {
    return {
      label: 'Хмарно',
      icon: 'cloudy',
    };
  }

  if ([45, 48].includes(code)) {
    return {
      label: 'Туман',
      icon: 'cloud',
    };
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return {
      label: 'Мряка',
      icon: 'rainy',
    };
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return {
      label: 'Дощ',
      icon: 'rainy',
    };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return {
      label: 'Сніг',
      icon: 'snow',
    };
  }

  if ([95, 96, 99].includes(code)) {
    return {
      label: 'Гроза',
      icon: 'thunderstorm',
    };
  }

  return {
    label: 'Невідомо',
    icon: 'cloud-outline',
  };
}

export function formatTemp(value, unit = 'C') {
  if (value === null || value === undefined) {
    return '—';
  }

  const temp =
    unit === 'F' ? value * 9 / 5 + 32 : value;

  return `${Math.round(temp)}°`;
}

export function formatDate(date) {
  return new Date(`${date}T12:00:00`)
    .toLocaleDateString('uk-UA', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
}

export function formatTime(date) {
  return date ? date.slice(11, 16) : '—';
}
