export type WeatherCondition = 'sunny' | 'partly-cloudy' | 'cloudy' | 'rainy';

export interface WeatherData {
  city: string;
  temperature: number;
  condition: WeatherCondition;
  windSpeed: number;
  windDirection: string;
  cloudiness: number;
  humidity: number;
  precipitationProbability: number;
  precipitationType?: 'rain' | 'snow' | 'none';
  precipitationAmount?: number;
  date: Date;
  forecast?: WeatherData[];
}

export interface City {
  id: string;
  name: string;
  currentWeather: WeatherData;
}

