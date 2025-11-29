import type { WeatherCondition } from '../types';

export const getWeatherDescription = (condition: WeatherCondition): string => {
  switch (condition) {
    case 'sunny':
      return 'Słonecznie';
    case 'partly-cloudy':
      return 'Częściowe zachmurzenie';
    case 'cloudy':
      return 'Pochmurnie';
    case 'rainy':
      return 'Deszczowo';
    default:
      return 'Częściowe zachmurzenie';
  }
};

