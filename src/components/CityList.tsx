import React from 'react';
import type { City } from '../types';
import { useSettings } from '../context/SettingsContext';

interface CityListProps {
  cities: City[];
  selectedCityId: string | null;
  onCitySelect: (city: City) => void;
  favorites: string[];
}

export const CityList: React.FC<CityListProps> = ({ cities, selectedCityId, onCitySelect, favorites }) => {
  const { addFavorite, removeFavorite } = useSettings();

  const favoritesSet = React.useMemo(() => new Set(favorites), [favorites]);

  const toggleFavorite = (e: React.MouseEvent, cityId: string) => {
    e.stopPropagation();
    if (favoritesSet.has(cityId)) {
      removeFavorite(cityId);
    } else {
      addFavorite(cityId);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      {cities.map((city) => {
        const isSelected = selectedCityId === city.id;
        const isFav = favoritesSet.has(city.id);

        return (
          <button
            key={city.id}
            onClick={() => onCitySelect(city)}
            className={`
              group w-full p-4 rounded-2xl transition-all duration-300 relative
              flex items-center justify-between
              ${isSelected
                ? 'bg-blue-500 shadow-lg shadow-blue-500/25 scale-[1.02]'
                : 'bg-white/5 hover:bg-white/10 hover:scale-[1.01]'
              }
            `}
          >
            <div className="flex flex-col items-start">
              <span className={`text-lg font-medium ${isSelected ? 'text-weather-pink' : 'text-weather-pink/90'}`}>
                {city.name}
              </span>
              <span className={`text-sm ${isSelected ? 'text-blue-100' : 'text-weather-pink/50'}`}>
                {city.currentWeather.condition}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className={`text-2xl font-light ${isSelected ? 'text-weather-pink' : 'text-weather-pink/90'}`}>
                {Math.round(city.currentWeather.temperature)}°
              </span>
              <div
                onClick={(e) => toggleFavorite(e, city.id)}
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center transition-colors
                  ${isSelected ? 'hover:bg-blue-400' : 'hover:bg-white/10'}
                `}
              >
                <svg
                  className={`w-5 h-5 transition-colors ${isFav ? 'text-yellow-400 fill-yellow-400' : 'text-weather-pink/30'}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
};
