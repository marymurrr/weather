import type { WeatherData, WeatherCondition, City } from '../types';
import { APP_CONFIG } from '../config/constants';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || '';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Mock data helper
const getRandomCondition = (): WeatherCondition => {
    const conditions: WeatherCondition[] = ['sunny', 'partly-cloudy', 'cloudy', 'rainy'];
    return conditions[Math.floor(Math.random() * conditions.length)];
};

const generateMockWeather = (cityName: string, isForecast = false): WeatherData => {
    const baseTemp = 15 + Math.random() * 15; // 15-30°C

    return {
        city: cityName,
        temperature: Math.round(baseTemp),
        condition: getRandomCondition(),
        windSpeed: Math.round(Math.random() * 20),
        windDirection: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.floor(Math.random() * 8)],
        cloudiness: Math.round(Math.random() * 100),
        humidity: Math.round(Math.random() * 100),
        precipitationProbability: Math.round(Math.random() * 100),
        precipitationType: Math.random() > 0.5 ? 'rain' : 'none',
        precipitationAmount: Math.random() > 0.5 ? Math.round(Math.random() * 10) : 0,
        date: new Date(Date.now() + (isForecast ? Math.random() * 86400000 * 5 : 0)),
    };
};

const generateMockForecast = (cityName: string): WeatherData[] => {
    return Array.from({ length: 5 }).map((_, i) => {
        const weather = generateMockWeather(cityName, true);
        weather.date = new Date(Date.now() + (i + 1) * 86400000);
        return weather;
    });
};

export const searchCities = async (query: string): Promise<City[]> => {
    // Mock search for now
    // In real app, this would call a geocoding API
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay

    if (!query) return [];

    return [
        { id: `${query}-1`, name: query, currentWeather: generateMockWeather(query) },
        { id: `${query}-2`, name: `${query} City`, currentWeather: generateMockWeather(`${query} City`) }
    ];
};

export const fetchWeatherData = async (cityName: string): Promise<WeatherData> => {
    if (!API_KEY) {
        console.warn('No API key found, using mock data');
        return {
            ...generateMockWeather(cityName),
            forecast: generateMockForecast(cityName)
        };
    }

    try {
        // Current Weather
        const weatherRes = await fetch(
            `${BASE_URL}/weather?q=${cityName}&units=metric&appid=${API_KEY}`
        );

        if (!weatherRes.ok) throw new Error('Weather fetch failed');
        const weatherData = await weatherRes.json();

        // Forecast
        const forecastRes = await fetch(
            `${BASE_URL}/forecast?q=${cityName}&units=metric&appid=${API_KEY}`
        );

        if (!forecastRes.ok) throw new Error('Forecast fetch failed');
        const forecastData = await forecastRes.json();

        return mapApiDataToModel(weatherData, forecastData);
    } catch (error) {
        console.error('API Error:', error);
        // Fallback to mock on error
        return {
            ...generateMockWeather(cityName),
            forecast: generateMockForecast(cityName)
        };
    }
};

const mapApiDataToModel = (current: any, forecast: any): WeatherData => {
    // Helper to map API condition codes to our internal types
    const mapCondition = (id: number): WeatherCondition => {
        if (id >= 800) return id === 800 ? 'sunny' : 'partly-cloudy';
        if (id >= 600) return 'rainy'; // Snow is also rainy for simplicity or add 'snowy'
        if (id >= 500) return 'rainy';
        if (id >= 300) return 'rainy';
        return 'cloudy';
    };

    const currentModel: WeatherData = {
        city: current.name,
        temperature: Math.round(current.main.temp),
        condition: mapCondition(current.weather[0].id),
        windSpeed: Math.round(current.wind.speed),
        windDirection: getWindDirection(current.wind.deg),
        cloudiness: current.clouds.all,
        humidity: current.main.humidity,
        precipitationProbability: 0, // Not available in standard current weather API
        precipitationType: current.rain ? 'rain' : current.snow ? 'snow' : 'none',
        precipitationAmount: current.rain?.['1h'] || current.snow?.['1h'] || 0,
        date: new Date(),
        forecast: forecast.list
            .filter((item: any, index: number) => index % 8 === 0) // Take every 8th item (24h)
            .slice(0, 5)
            .map((item: any) => ({
                city: current.name,
                temperature: Math.round(item.main.temp),
                condition: mapCondition(item.weather[0].id),
                windSpeed: Math.round(item.wind.speed),
                windDirection: getWindDirection(item.wind.deg),
                cloudiness: item.clouds.all,
                humidity: item.main.humidity,
                precipitationProbability: Math.round(item.pop * 100),
                precipitationType: item.rain ? 'rain' : item.snow ? 'snow' : 'none',
                precipitationAmount: item.rain?.['3h'] || item.snow?.['3h'] || 0,
                date: new Date(item.dt * 1000),
            }))
    };

    return currentModel;
};

const getWindDirection = (deg: number): string => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return directions[Math.round(deg / 45) % 8];
};
