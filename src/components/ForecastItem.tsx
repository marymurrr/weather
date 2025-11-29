import React from 'react';
import type { WeatherData } from '../types';
import { useSettings } from '../context/SettingsContext';

interface ForecastItemProps {
    data: WeatherData;
}

export const ForecastItem: React.FC<ForecastItemProps> = ({ data }) => {
    const { unit } = useSettings();

    const getDayName = (date: Date) => {
        return new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(date);
    };

    const getIcon = (condition: string) => {
        switch (condition) {
            case 'sunny': return '☀️';
            case 'partly-cloudy': return '⛅';
            case 'cloudy': return '☁️';
            case 'rainy': return '🌧️';
            case 'snow': return '❄️';
            default: return '☀️';
        }
    };

    const convertTemp = (temp: number) => {
        if (unit === 'F') return Math.round((temp * 9 / 5) + 32);
        if (unit === 'K') return Math.round(temp + 273.15);
        return Math.round(temp);
    };

    return (
        <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 border border-white/5 min-w-[100px]">
            <span className="text-weather-pink/70 text-sm">{getDayName(data.date)}</span>
            <span className="text-3xl">{getIcon(data.condition)}</span>
            <span className="text-weather-pink font-medium text-lg">
                {convertTemp(data.temperature)}°
            </span>
        </div>
    );
};
