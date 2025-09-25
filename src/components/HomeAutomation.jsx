import { useState, useEffect } from 'react';

export default function HomeAutomation() {
  const [scenarios, setScenarios] = useState({
    morning: { active: false, time: '07:00' },
    evening: { active: false, time: '18:00' },
    night: { active: false, time: '22:00' },
    away: { active: false },
    party: { active: false },
    movie: { active: false }
  });

  const [energyData, setEnergyData] = useState({
    current: 2.4,
    today: 18.6,
    thisMonth: 542,
    savings: 23
  });

  const activateScenario = (scenarioName) => {
    setScenarios(prev => ({
      ...prev,
      [scenarioName]: { ...prev[scenarioName], active: !prev[scenarioName].active }
    }));
  };

  const scenarioDetails = {
    morning: {
      name: 'Good Morning',
      description: 'Gradually increase lights, start coffee maker, open curtains',
      icon: '🌅',
      color: 'from-yellow-400 to-orange-500'
    },
    evening: {
      name: 'Welcome Home',
      description: 'Turn on lights, adjust temperature, activate security',
      icon: '🏠',
      color: 'from-blue-400 to-indigo-500'
    },
    night: {
      name: 'Good Night',
      description: 'Dim all lights, lock doors, set alarm, lower temperature',
      icon: '🌙',
      color: 'from-purple-400 to-blue-500'
    },
    away: {
      name: 'Away Mode',
      description: 'Activate security, turn off non-essential devices, simulate presence',
      icon: '🔒',
      color: 'from-red-400 to-pink-500'
    },
    party: {
      name: 'Party Mode',
      description: 'Colorful lighting, music system, climate control',
      icon: '🎉',
      color: 'from-pink-400 to-purple-500'
    },
    movie: {
      name: 'Movie Night',
      description: 'Dim lights, close curtains, optimize audio/video',
      icon: '🎬',
      color: 'from-gray-400 to-gray-600'
    }
  };

  return (
    <section className="py-20 bg-neutral-50 dark:bg-neutral-800">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-neutral-900 dark:text-white">
            Home Automation
          </h2>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
            Create perfect ambiance for every moment with intelligent automation scenarios and real-time energy monitoring.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Automation Scenarios */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-6 text-neutral-900 dark:text-white">Smart Scenarios</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(scenarios).map(([key, scenario]) => (
                <div key={key} className="card-shape bg-white dark:bg-neutral-900 p-6 hover:scale-105 transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${scenarioDetails[key].color} flex items-center justify-center text-2xl`}>
                        {scenarioDetails[key].icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-neutral-900 dark:text-white">{scenarioDetails[key].name}</h4>
                        {scenario.time && (
                          <input
                            type="time"
                            value={scenario.time}
                            onChange={(e) => setScenarios(prev => ({
                              ...prev,
                              [key]: { ...prev[key], time: e.target.value }
                            }))}
                            className="input-shape text-xs px-2 py-1 mt-1"
                          />
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => activateScenario(key)}
                      className={`w-12 h-6 rounded-full transition-all duration-300 ${
                        scenario.active ? 'bg-green-400' : 'bg-neutral-300 dark:bg-neutral-600'
                      }`}
                    >
                      <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                        scenario.active ? 'translate-x-6' : 'translate-x-0.5'
                      }`} />
                    </button>
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    {scenarioDetails[key].description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Energy Monitoring */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">Energy Monitor</h3>
            
            <div className="card-shape bg-white dark:bg-neutral-900 p-6">
              <div className="text-center mb-6">
                <div className="text-3xl font-bold text-green-500 mb-2">{energyData.current} kW</div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">Current Usage</div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-neutral-600 dark:text-neutral-400">Today</span>
                  <span className="font-semibold text-neutral-900 dark:text-white">{energyData.today} kWh</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-600 dark:text-neutral-400">This Month</span>
                  <span className="font-semibold text-neutral-900 dark:text-white">{energyData.thisMonth} kWh</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-600 dark:text-neutral-400">Savings</span>
                  <span className="font-semibold text-green-500">+{energyData.savings}%</span>
                </div>
              </div>
              
              <div className="mt-6">
                <div className="text-sm text-neutral-600 dark:text-neutral-400 mb-2">Energy Efficiency</div>
                <div className="w-full bg-neutral-200 dark:bg-neutral-700 rounded-full h-3">
                  <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full" style={{width: `${energyData.savings + 50}%`}}></div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card-shape bg-white dark:bg-neutral-900 p-6">
              <h4 className="font-bold mb-4 text-neutral-900 dark:text-white">Quick Actions</h4>
              <div className="space-y-3">
                <button className="button-shape w-full bg-red-500 text-white py-3 hover:bg-red-600 transition-colors">
                  Emergency Mode
                </button>
                <button className="button-shape w-full bg-amber-500 text-white py-3 hover:bg-amber-600 transition-colors">
                  All Lights Off
                </button>
                <button className="button-shape w-full bg-blue-500 text-white py-3 hover:bg-blue-600 transition-colors">
                  Eco Mode
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
