import { useState, useEffect } from 'react';
import WeatherWidget from './WeatherWidget';
import SmartScheduler from './SmartScheduler';
import VoiceCommand from './VoiceCommand';
import PerformanceMonitor from './PerformanceMonitor';

export default function SmartDashboard() {
  const [devices, setDevices] = useState(() => {
    const saved = localStorage.getItem('smartHomeDevices');
    return saved ? JSON.parse(saved) : {
      lights: { living_room: false, bedroom: true, kitchen: false },
      temperature: 22,
      security: true,
      energy: 1247
    };
  });

  const [suggestions, setSuggestions] = useState([]);
  const [energyHistory, setEnergyHistory] = useState([1200, 1180, 1220, 1247]);

  // Save devices to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('smartHomeDevices', JSON.stringify(devices));
  }, [devices]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDevices(prev => ({
        ...prev,
        energy: prev.energy + Math.floor(Math.random() * 20) - 10
      }));
      
      setEnergyHistory(prev => {
        const newHistory = [...prev.slice(-6), devices.energy];
        return newHistory;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [devices.energy]);

  // Generate AI suggestions based on device states
  useEffect(() => {
    const newSuggestions = [];
    
    if (devices.temperature > 24) {
      newSuggestions.push({
        id: 1,
        type: 'energy',
        message: 'Consider lowering temperature by 2°C to save 15% energy',
        action: () => setDevices(prev => ({ ...prev, temperature: prev.temperature - 2 }))
      });
    }
    
    if (Object.values(devices.lights).filter(Boolean).length > 2) {
      newSuggestions.push({
        id: 2,
        type: 'efficiency',
        message: 'Multiple lights are on. Turn off unused lights to save energy',
        action: () => setDevices(prev => ({ 
          ...prev, 
          lights: { ...prev.lights, bedroom: false } 
        }))
      });
    }
    
    if (devices.energy > 1300) {
      newSuggestions.push({
        id: 3,
        type: 'alert',
        message: 'High energy usage detected. Check for unnecessary devices',
        action: () => {}
      });
    }

    setSuggestions(newSuggestions);
  }, [devices]);

  const toggleLight = (room) => {
    setDevices(prev => ({
      ...prev,
      lights: { ...prev.lights, [room]: !prev.lights[room] }
    }));
  };

  const adjustTemperature = (delta) => {
    setDevices(prev => ({
      ...prev,
      temperature: Math.max(16, Math.min(30, prev.temperature + delta))
    }));
  };

  const toggleSecurity = () => {
    setDevices(prev => ({ ...prev, security: !prev.security }));
  };

  const handleVoiceCommand = (command) => {
    switch (command.type) {
      case 'lights':
        if (command.action === 'on') {
          setDevices(prev => ({
            ...prev,
            lights: { ...prev.lights, [command.room]: true }
          }));
        } else if (command.action === 'off') {
          if (command.room === 'all') {
            setDevices(prev => ({
              ...prev,
              lights: { living_room: false, bedroom: false, kitchen: false }
            }));
          }
        }
        break;
      case 'temperature':
        setDevices(prev => ({ ...prev, temperature: command.value }));
        break;
      case 'security':
        toggleSecurity();
        break;
      case 'scene':
        if (command.scene === 'goodnight') {
          setDevices(prev => ({
            ...prev,
            lights: { living_room: false, bedroom: false, kitchen: false },
            temperature: 18,
            security: true
          }));
        } else if (command.scene === 'welcome') {
          setDevices(prev => ({
            ...prev,
            lights: { living_room: true, bedroom: true, kitchen: true },
            security: true
          }));
        }
        break;
    }
  };

  return (
    <section id="dashboard" className="bg-gradient-to-br from-neutral-50 to-amber-50 dark:from-neutral-800 dark:to-neutral-900 py-16">
      <div className="container mx-auto px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-amber-600 mb-4">Smart Home Dashboard</h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-300">
            Control your devices and get AI-powered suggestions in real-time
          </p>
        </div>

        {/* AI Suggestions */}
        {suggestions.length > 0 && (
          <div className="mb-8 bg-white dark:bg-neutral-800 rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              AI Suggestions
            </h3>
            <div className="space-y-3">
              {suggestions.map(suggestion => (
                <div key={suggestion.id} className="flex items-center justify-between p-3 bg-amber-50 dark:bg-neutral-700 rounded-lg">
                  <span className="text-sm">{suggestion.message}</span>
                  <button
                    onClick={suggestion.action}
                    className="px-3 py-1 bg-amber-500 text-white rounded text-sm hover:bg-amber-600 transition-colors"
                  >
                    Apply
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Weather Widget */}
          <div className="animate-scaleIn" style={{animationDelay: '0.1s'}}>
            <WeatherWidget />
          </div>
          
          {/* Lighting Control */}
          <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl p-6 transform hover:scale-105 transition-all duration-500 animate-slideInLeft border border-amber-100 dark:border-amber-900/20" style={{animationDelay: '0.2s'}}>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              Smart Lighting
            </h3>
            <div className="space-y-3">
              {Object.entries(devices.lights).map(([room, isOn]) => (
                <div key={room} className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/10 dark:to-yellow-900/10 hover:from-amber-100 hover:to-yellow-100 dark:hover:from-amber-900/20 dark:hover:to-yellow-900/20 transition-all duration-300">
                  <span className="capitalize font-medium text-gray-700 dark:text-gray-300">{room.replace('_', ' ')}</span>
                  <button
                    onClick={() => toggleLight(room)}
                    className={`relative w-14 h-7 rounded-full transition-all duration-300 shadow-inner ${
                      isOn ? 'bg-gradient-to-r from-amber-400 to-yellow-500 shadow-amber-200' : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  >
                    <div className={`w-6 h-6 bg-white rounded-full shadow-lg transform transition-all duration-300 ${
                      isOn ? 'translate-x-7 shadow-amber-300' : 'translate-x-0.5'
                    }`} />
                    {isOn && <div className="absolute inset-0 rounded-full animate-pulse bg-amber-400/30"></div>}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Temperature Control */}
          <div className="relative bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl p-8 animate-fadeInUp transform hover:scale-105 transition-all duration-500 gradient-border overflow-hidden wave-pattern" style={{animationDelay: '0.3s'}}>
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <div className="p-2 bg-gradient-to-br from-red-100 to-orange-100 dark:from-red-900/20 dark:to-orange-900/20 rounded-lg">
                <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              Climate Control
            </h3>
            <div className="text-center">
              <div className="relative mb-6">
                <div className="text-5xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent mb-2">{devices.temperature}°C</div>
                <div className="w-full bg-gradient-to-r from-blue-200 via-green-200 to-red-200 h-2 rounded-full">
                  <div 
                    className="h-2 bg-gradient-to-r from-red-400 to-orange-400 rounded-full transition-all duration-500 shadow-lg"
                    style={{ width: `${((devices.temperature - 16) / 14) * 100}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>16°</span>
                  <span>30°</span>
                </div>
              </div>
              <div className="flex justify-center gap-6">
                <button
                  onClick={() => adjustTemperature(-1)}
                  className="group w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 text-white rounded-2xl hover:from-blue-500 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110 flex items-center justify-center"
                >
                  <svg className="w-6 h-6 group-hover:scale-125 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M20 12H4" />
                  </svg>
                </button>
                <button
                  onClick={() => adjustTemperature(1)}
                  className="group w-14 h-14 bg-gradient-to-br from-red-400 to-red-600 text-white rounded-2xl hover:from-red-500 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-110 flex items-center justify-center"
                >
                  <svg className="w-6 h-6 group-hover:scale-125 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Voice Command */}
          <div className="animate-fadeInUp" style={{animationDelay: '0.4s'}}>
            <VoiceCommand onCommand={handleVoiceCommand} />
          </div>

          {/* Security & Energy */}
          <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Security & Energy
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Security System</span>
                <div className={`px-3 py-1 rounded-full text-sm ${
                  devices.security ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {devices.security ? 'Armed' : 'Disarmed'}
                </div>
              </div>
              <button
                onClick={toggleSecurity}
                className="w-full py-2 bg-amber-500 text-white rounded hover:bg-amber-600 transition-colors"
              >
                Toggle Security
              </button>
              <div className="border-t pt-4">
                <div className="text-sm text-gray-600 dark:text-gray-400">Energy Usage</div>
                <div className="text-2xl font-bold text-amber-600">{devices.energy}W</div>
                <div className="flex gap-1 mt-2">
                  {energyHistory.map((value, index) => (
                    <div
                      key={index}
                      className="flex-1 bg-amber-200 rounded"
                      style={{ height: `${(value / 1400) * 40}px` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Smart Scheduler */}
        <div className="mt-8">
          <SmartScheduler />
        </div>

        {/* Performance Monitor */}
        <div className="mt-8">
          <PerformanceMonitor />
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white dark:bg-neutral-800 rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => setDevices(prev => ({ 
                ...prev, 
                lights: { living_room: false, bedroom: false, kitchen: false } 
              }))}
              className="p-4 bg-gray-100 dark:bg-neutral-700 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-600 transition-colors"
            >
              <div className="text-2xl mb-2">💡</div>
              <div className="text-sm">All Lights Off</div>
            </button>
            <button
              onClick={() => setDevices(prev => ({ ...prev, temperature: 20 }))}
              className="p-4 bg-gray-100 dark:bg-neutral-700 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-600 transition-colors"
            >
              <div className="text-2xl mb-2">❄️</div>
              <div className="text-sm">Eco Mode</div>
            </button>
            <button
              onClick={() => setDevices(prev => ({ 
                ...prev, 
                lights: { living_room: true, bedroom: true, kitchen: true },
                security: true
              }))}
              className="p-4 bg-gray-100 dark:bg-neutral-700 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-600 transition-colors"
            >
              <div className="text-2xl mb-2">🏠</div>
              <div className="text-sm">Welcome Home</div>
            </button>
            <button
              onClick={() => setDevices(prev => ({ 
                ...prev, 
                lights: { living_room: false, bedroom: false, kitchen: false },
                temperature: 18,
                security: true
              }))}
              className="p-4 bg-gray-100 dark:bg-neutral-700 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-600 transition-colors"
            >
              <div className="text-2xl mb-2">🌙</div>
              <div className="text-sm">Good Night</div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
