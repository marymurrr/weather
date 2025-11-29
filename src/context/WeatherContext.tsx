import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { WeatherData, City } from '../types';
import { fetchWeatherData, searchCities } from '../api/weather';
import { APP_CONFIG } from '../config/constants';
import { allCities as defaultCities } from '../data/cities';

interface WeatherContextType {
    currentWeather: WeatherData | null;
    selectedCity: City | null;
    isLoading: boolean;
    error: string | null;
    selectCity: (city: City) => void;
    refreshWeather: () => Promise<void>;
    searchAndSelectCity: (query: string) => Promise<void>;
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export const WeatherProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [selectedCity, setSelectedCity] = useState<City | null>(null);
    const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Initial load
    useEffect(() => {
        const init = async () => {
            // Try to find default city
            const defaultCity = defaultCities.find(c => c.name === APP_CONFIG.defaultCity) || defaultCities[0];
            if (defaultCity) {
                await selectCity(defaultCity);
            }
        };
        init();
    }, []);

    const selectCity = useCallback(async (city: City) => {
        setIsLoading(true);
        setError(null);
        setSelectedCity(city);

        try {
            const data = await fetchWeatherData(city.name);
            setCurrentWeather(data);
            // Update the city object with new weather data if needed, 
            // but we keep them separate in state for clarity
        } catch (err) {
            setError('Failed to fetch weather data');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    const refreshWeather = useCallback(async () => {
        if (selectedCity) {
            await selectCity(selectedCity);
        }
    }, [selectedCity, selectCity]);

    const searchAndSelectCity = useCallback(async (query: string) => {
        setIsLoading(true);
        try {
            const results = await searchCities(query);
            if (results.length > 0) {
                await selectCity(results[0]);
            } else {
                setError('City not found');
            }
        } catch (err) {
            setError('Search failed');
        } finally {
            setIsLoading(false);
        }
    }, [selectCity]);

    return (
        <WeatherContext.Provider value={{
            currentWeather,
            selectedCity,
            isLoading,
            error,
            selectCity,
            refreshWeather,
            searchAndSelectCity
        }}>
            {children}
        </WeatherContext.Provider>
    );
};

export const useWeather = () => {
    const context = useContext(WeatherContext);
    if (context === undefined) {
        throw new Error('useWeather must be used within a WeatherProvider');
    }
    return context;
};
