import type { City, WeatherData } from '../types';

const weatherData: Record<string, WeatherData> = {
  Warszawa: {
    city: 'Warszawa',
    temperature: 18,
    condition: 'partly-cloudy',
    windSpeed: 15,
    cloudiness: 65,
    precipitation: 10,
    date: new Date('2024-05-14T15:30:00'),
  },
  Kraków: {
    city: 'Kraków',
    temperature: 22,
    condition: 'sunny',
    windSpeed: 12,
    cloudiness: 20,
    precipitation: 0,
    date: new Date('2024-05-14T15:30:00'),
  },
  Gdańsk: {
    city: 'Gdańsk',
    temperature: 15,
    condition: 'rainy',
    windSpeed: 18,
    cloudiness: 85,
    precipitation: 60,
    date: new Date('2024-05-14T15:30:00'),
  },
  Wrocław: {
    city: 'Wrocław',
    temperature: 17,
    condition: 'cloudy',
    windSpeed: 14,
    cloudiness: 75,
    precipitation: 20,
    date: new Date('2024-05-14T15:30:00'),
  },
  Poznań: {
    city: 'Poznań',
    temperature: 19,
    condition: 'sunny',
    windSpeed: 10,
    cloudiness: 30,
    precipitation: 5,
    date: new Date('2024-05-14T15:30:00'),
  },
  Łódź: {
    city: 'Łódź',
    temperature: 16,
    condition: 'partly-cloudy',
    windSpeed: 13,
    cloudiness: 55,
    precipitation: 15,
    date: new Date('2024-05-14T15:30:00'),
  },
  Katowice: {
    city: 'Katowice',
    temperature: 20,
    condition: 'sunny',
    windSpeed: 11,
    cloudiness: 25,
    precipitation: 0,
    date: new Date('2024-05-14T15:30:00'),
  },
  Lublin: {
    city: 'Lublin',
    temperature: 18,
    condition: 'cloudy',
    windSpeed: 12,
    cloudiness: 70,
    precipitation: 25,
    date: new Date('2024-05-14T15:30:00'),
  },
};

export const allCities: City[] = [
  {
    id: '1',
    name: 'Warszawa',
    currentWeather: weatherData.Warszawa,
  },
  {
    id: '2',
    name: 'Kraków',
    currentWeather: weatherData.Kraków,
  },
  {
    id: '3',
    name: 'Gdańsk',
    currentWeather: weatherData.Gdańsk,
  },
  {
    id: '4',
    name: 'Wrocław',
    currentWeather: weatherData.Wrocław,
  },
  {
    id: '5',
    name: 'Poznań',
    currentWeather: weatherData.Poznań,
  },
  {
    id: '6',
    name: 'Łódź',
    currentWeather: weatherData.Łódź,
  },
  {
    id: '7',
    name: 'Katowice',
    currentWeather: weatherData.Katowice,
  },
  {
    id: '8',
    name: 'Lublin',
    currentWeather: weatherData.Lublin,
  },
];

// Helper function to get all available cities (for search)
export const getAllAvailableCities = (): City[] => allCities;

// Helper function to search cities
export const searchCities = (query: string): City[] => {
  if (!query.trim()) return [];
  const lowerQuery = query.toLowerCase();
  return allCities.filter((city) =>
    city.name.toLowerCase().includes(lowerQuery)
  );
};

// Helper function to get weather by city name
export const getWeatherByCityName = (cityName: string): WeatherData | null => {
  const city = allCities.find((c) => c.name === cityName);
  return city?.currentWeather || null;
};

