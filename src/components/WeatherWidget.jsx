import { useState, useEffect } from 'react';

export default function WeatherWidget() {
  const [weather, setWeather] = useState({
    temperature: 22,
    condition: 'sunny',
    humidity: 65,
    windSpeed: 12
  });

  const [forecast, setForecast] = useState([
    { day: 'Today', temp: 22, condition: 'sunny' },
    { day: 'Tomorrow', temp: 19, condition: 'cloudy' },
    { day: 'Wed', temp: 25, condition: 'sunny' },
    { day: 'Thu', temp: 18, condition: 'rainy' }
  ]);

  // Simulate weather updates
  useEffect(() => {
    const interval = setInterval(() => {
      const conditions = ['sunny', 'cloudy', 'rainy', 'partly-cloudy'];
      const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];
      
      setWeather(prev => ({
        ...prev,
        temperature: prev.temperature + (Math.random() - 0.5) * 2,
        condition: Math.random() > 0.9 ? randomCondition : prev.condition,
        humidity: Math.max(30, Math.min(90, prev.humidity + (Math.random() - 0.5) * 10)),
        windSpeed: Math.max(0, Math.min(30, prev.windSpeed + (Math.random() - 0.5) * 5))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'sunny':
        return '☀️';
      case 'cloudy':
        return '☁️';
      case 'rainy':
        return '🌧️';
      case 'partly-cloudy':
        return '⛅';
      default:
        return '☀️';
    }
  };

  const getWeatherColor = (condition) => {
    switch (condition) {
      case 'sunny':
        return 'from-yellow-400 to-orange-500';
      case 'cloudy':
        return 'from-gray-400 to-gray-600';
      case 'rainy':
        return 'from-blue-400 to-blue-600';
      case 'partly-cloudy':
        return 'from-yellow-300 to-gray-400';
      default:
        return 'from-yellow-400 to-orange-500';
    }
  };

  return (
    <div className={`bg-gradient-to-br ${getWeatherColor(weather.condition)} rounded-lg shadow-lg p-6 text-white`}>
      <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.002 4.002 0 003 15z" />
        </svg>
        Weather
      </h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center">
          <div className="text-4xl mb-2">{getWeatherIcon(weather.condition)}</div>
          <div className="text-3xl font-bold">{Math.round(weather.temperature)}°C</div>
          <div className="text-sm opacity-80 capitalize">{weather.condition}</div>
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Humidity:</span>
            <span>{Math.round(weather.humidity)}%</span>
          </div>
          <div className="flex justify-between">
            <span>Wind:</span>
            <span>{Math.round(weather.windSpeed)} km/h</span>
          </div>
          <div className="flex justify-between">
            <span>Feels like:</span>
            <span>{Math.round(weather.temperature + 2)}°C</span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/20 pt-4">
        <h4 className="text-sm font-semibold mb-3">4-Day Forecast</h4>
        <div className="grid grid-cols-4 gap-2 text-xs">
          {forecast.map((day, index) => (
            <div key={index} className="text-center">
              <div className="font-medium">{day.day}</div>
              <div className="text-lg my-1">{getWeatherIcon(day.condition)}</div>
              <div>{Math.round(day.temp)}°</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
