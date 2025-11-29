import React, { createContext, useContext, useState, useEffect } from 'react';

export type Unit = 'C' | 'F' | 'K';

interface SettingsContextType {
    unit: Unit;
    setUnit: (unit: Unit) => void;
    favorites: string[]; // City IDs
    addFavorite: (cityId: string) => void;
    removeFavorite: (cityId: string) => void;
    isFavorite: (cityId: string) => boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Unit State
    const [unit, setUnitState] = useState<Unit>(() => {
        return (localStorage.getItem('weather_unit') as Unit) || 'C';
    });

    // Favorites State
    const [favorites, setFavorites] = useState<string[]>(() => {
        const saved = localStorage.getItem('weather_favorites');
        return saved ? JSON.parse(saved) : [];
    });

    // Persistence
    useEffect(() => {
        localStorage.setItem('weather_unit', unit);
    }, [unit]);

    useEffect(() => {
        localStorage.setItem('weather_favorites', JSON.stringify(favorites));
    }, [favorites]);

    const setUnit = (newUnit: Unit) => {
        setUnitState(newUnit);
    };

    const addFavorite = (cityId: string) => {
        setFavorites(prev => {
            if (prev.includes(cityId)) return prev;
            return [...prev, cityId];
        });
    };

    const removeFavorite = (cityId: string) => {
        setFavorites(prev => prev.filter(id => id !== cityId));
    };

    const isFavorite = (cityId: string) => {
        return favorites.includes(cityId);
    };

    return (
        <SettingsContext.Provider value={{ unit, setUnit, favorites, addFavorite, removeFavorite, isFavorite }}>
            {children}
        </SettingsContext.Provider>
    );
};

export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (context === undefined) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
};
