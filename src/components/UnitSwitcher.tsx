import React from 'react';
import { useSettings, type Unit } from '../context/SettingsContext';

export const UnitSwitcher: React.FC = () => {
    const { unit, setUnit } = useSettings();

    const units: Unit[] = ['C', 'F', 'K'];

    return (
        <div className="flex bg-white/10 rounded-lg p-1 gap-1">
            {units.map((u) => (
                <button
                    key={u}
                    onClick={() => setUnit(u)}
                    className={`
            px-3 py-1 rounded-md text-sm font-medium transition-colors
            ${unit === u
                            ? 'bg-white text-blue-500 shadow-sm'
                            : 'text-weather-pink/70 hover:text-weather-pink hover:bg-white/5'
                        }
          `}
                >
                    °{u}
                </button>
            ))}
        </div>
    );
};
