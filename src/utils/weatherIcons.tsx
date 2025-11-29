import { Cloud, CloudRain, Sun } from 'lucide-react';
import type { WeatherCondition } from '../types';

interface WeatherIconProps {
  condition: WeatherCondition;
  size?: number;
  className?: string;
}

export const WeatherIcon = ({
  condition,
  size = 64,
  className = '',
}: WeatherIconProps) => {
  const iconProps = {
    size,
    className,
    color: '#FFD700',
  };

  switch (condition) {
    case 'sunny':
      return <Sun {...iconProps} />;
    case 'partly-cloudy':
      return (
        <div style={{ position: 'relative', display: 'inline-block' }}>
          <Sun {...iconProps} style={{ opacity: 0.7 }} />
          <Cloud
            {...iconProps}
            style={{ position: 'absolute', top: -10, left: 20, opacity: 0.6 }}
          />
        </div>
      );
    case 'cloudy':
      return <Cloud {...iconProps} color="#666" />;
    case 'rainy':
      return <CloudRain {...iconProps} color="#4A90E2" />;
    default:
      return <Sun {...iconProps} />;
  }
};

