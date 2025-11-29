import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { useSettings } from '../context/SettingsContext';
import { UnitSwitcher } from './UnitSwitcher';
import { ForecastItem } from './ForecastItem';

export const WeatherDetails: React.FC = () => {
  const { currentWeather, isLoading, error } = useWeather();
  const { unit } = useSettings();

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center text-weather-pink/50">
        Loading weather data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center text-red-400">
        {error}
      </div>
    );
  }

  if (!currentWeather) {
    return (
      <div className="flex-1 flex items-center justify-center text-weather-pink/50">
        Select a city to view details
      </div>
    );
  }

  const convertTemp = (temp: number) => {
    if (unit === 'F') return Math.round((temp * 9 / 5) + 32);
    if (unit === 'K') return Math.round(temp + 273.15);
    return Math.round(temp);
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

  return (
    <div className="flex-1 flex flex-col gap-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold text-weather-pink mb-2">{currentWeather.city}</h1>
          <p className="text-weather-pink/50 text-lg">
            {new Intl.DateTimeFormat('en-US', { weekday: 'long', day: 'numeric', month: 'long' }).format(currentWeather.date)}
          </p>
        </div>
        <UnitSwitcher />
      </div>

      {/* Main Weather Card */}
      <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-3xl p-8 border border-white/10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start">
            <span className="text-9xl mb-4">{getIcon(currentWeather.condition)}</span>
            <span className="text-2xl text-weather-pink/90 capitalize">{currentWeather.condition.replace('-', ' ')}</span>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <span className="text-8xl font-light text-weather-pink mb-2">
              {convertTemp(currentWeather.temperature)}°
            </span>
            <div className="flex gap-6 text-weather-pink/70">
              <div className="flex flex-col items-center">
                <span className="text-sm uppercase tracking-wider text-weather-pink/40">Wind</span>
                <span className="font-medium">{currentWeather.windSpeed} km/h {currentWeather.windDirection}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-sm uppercase tracking-wider text-weather-pink/40">Humidity</span>
                <span className="font-medium">{currentWeather.humidity}%</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-sm uppercase tracking-wider text-weather-pink/40">Cloudiness</span>
                <span className="font-medium">{currentWeather.cloudiness}%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/10">
          <div className="bg-white/5 rounded-xl p-4 flex flex-col items-center">
            <span className="text-weather-pink/40 text-sm mb-1">Precipitation</span>
            <span className="text-weather-pink font-medium">{currentWeather.precipitationProbability}%</span>
          </div>
          <div className="bg-white/5 rounded-xl p-4 flex flex-col items-center">
            <span className="text-weather-pink/40 text-sm mb-1">Amount</span>
            <span className="text-weather-pink font-medium">{currentWeather.precipitationAmount} mm</span>
          </div>
          <div className="bg-white/5 rounded-xl p-4 flex flex-col items-center">
            <span className="text-weather-pink/40 text-sm mb-1">Type</span>
            <span className="text-weather-pink font-medium capitalize">{currentWeather.precipitationType}</span>
          </div>
          <div className="bg-white/5 rounded-xl p-4 flex flex-col items-center">
            <span className="text-weather-pink/40 text-sm mb-1">Wind Dir</span>
            <span className="text-weather-pink font-medium">{currentWeather.windDirection}</span>
          </div>
        </div>
      </div>

      {/* Forecast */}
      <div>
        <h2 className="text-weather-pink/50 text-sm font-medium mb-4 uppercase tracking-wider">
          5-Day Forecast
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {currentWeather.forecast?.map((day, index) => (
            <ForecastItem key={index} data={day} />
          ))}
        </div>
      </div>
    </div>
  );
};
