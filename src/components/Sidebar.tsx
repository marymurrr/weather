import React from 'react';
import { CityList } from './CityList';
import { CitySearch } from './CitySearch';
import { useWeather } from '../context/WeatherContext';
import { useSettings } from '../context/SettingsContext';
import { allCities } from '../data/cities';

export const Sidebar: React.FC = () => {
  const { selectedCity, selectCity } = useWeather();
  const { favorites } = useSettings();

  return (
    <div className="w-full md:w-[400px] flex flex-col gap-6">
      <CitySearch />

      <div className="bg-white/5 backdrop-blur-md rounded-3xl p-6 flex-1 border border-white/10">
        <h2 className="text-weather-pink/50 text-sm font-medium mb-4 uppercase tracking-wider">
          Popular Cities
        </h2>
        <CityList
          cities={allCities}
          selectedCityId={selectedCity?.id || null}
          onCitySelect={selectCity}
          favorites={favorites}
        />
      </div>
    </div>
  );
};
