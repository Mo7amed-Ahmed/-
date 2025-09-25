import { useState } from 'react';

export default function SmartRooms() {
  const [rooms, setRooms] = useState({
    living_room: {
      lights: true,
      temperature: 22,
      tv: false,
      curtains: 'open'
    },
    bedroom: {
      lights: false,
      temperature: 20,
      fan: false,
      alarm: '07:00'
    },
    kitchen: {
      lights: true,
      temperature: 24,
      dishwasher: false,
      coffee_maker: false
    },
    bathroom: {
      lights: false,
      temperature: 23,
      water_heater: true,
      ventilation: false
    },
    office: {
      lights: true,
      temperature: 21,
      computer: true,
      air_purifier: true
    },
    garage: {
      lights: false,
      door: 'closed',
      security: true,
      temperature: 18
    }
  });

  const updateRoom = (roomName, device, value) => {
    setRooms(prev => ({
      ...prev,
      [roomName]: {
        ...prev[roomName],
        [device]: value
      }
    }));
  };

  const roomIcons = {
    living_room: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
    ),
    bedroom: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    ),
    kitchen: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    ),
    bathroom: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11M8 14h8" />
    ),
    office: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    ),
    garage: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1" />
    )
  };

  const roomNames = {
    living_room: 'Living Room',
    bedroom: 'Bedroom',
    kitchen: 'Kitchen',
    bathroom: 'Bathroom',
    office: 'Office',
    garage: 'Garage'
  };

  return (
    <section className="py-20 bg-white dark:bg-neutral-900">
      <div className="container mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-neutral-900 dark:text-white">
            Smart Home Control
          </h2>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
            Control every room in your house with intelligent automation. Manage lighting, temperature, security, and appliances from anywhere.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {Object.entries(rooms).map(([roomName, roomData]) => (
            <div key={roomName} className="card-shape bg-white dark:bg-neutral-800 p-6 hover:scale-105 transition-all duration-300 animate-fadeInUp">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {roomIcons[roomName]}
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                  {roomNames[roomName]}
                </h3>
              </div>

              <div className="space-y-4">
                {/* Lights Control */}
                <div className="flex items-center justify-between">
                  <span className="text-neutral-600 dark:text-neutral-400">Lights</span>
                  <button
                    onClick={() => updateRoom(roomName, 'lights', !roomData.lights)}
                    className={`w-12 h-6 rounded-full transition-all duration-300 ${
                      roomData.lights ? 'bg-amber-400' : 'bg-neutral-300 dark:bg-neutral-600'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                      roomData.lights ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>

                {/* Temperature Control */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-600 dark:text-neutral-400">Temperature</span>
                    <span className="font-semibold text-neutral-900 dark:text-white">{roomData.temperature}°C</span>
                  </div>
                  <input
                    type="range"
                    min="16"
                    max="28"
                    value={roomData.temperature}
                    onChange={(e) => updateRoom(roomName, 'temperature', parseInt(e.target.value))}
                    className="w-full h-2 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Room-specific controls */}
                {roomName === 'living_room' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">TV</span>
                      <button
                        onClick={() => updateRoom(roomName, 'tv', !roomData.tv)}
                        className={`w-12 h-6 rounded-full transition-all duration-300 ${
                          roomData.tv ? 'bg-blue-400' : 'bg-neutral-300 dark:bg-neutral-600'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                          roomData.tv ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Curtains</span>
                      <button
                        onClick={() => updateRoom(roomName, 'curtains', roomData.curtains === 'open' ? 'closed' : 'open')}
                        className="button-shape px-3 py-1 bg-neutral-100 dark:bg-neutral-700 text-sm"
                      >
                        {roomData.curtains}
                      </button>
                    </div>
                  </>
                )}

                {roomName === 'bedroom' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Fan</span>
                      <button
                        onClick={() => updateRoom(roomName, 'fan', !roomData.fan)}
                        className={`w-12 h-6 rounded-full transition-all duration-300 ${
                          roomData.fan ? 'bg-blue-400' : 'bg-neutral-300 dark:bg-neutral-600'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                          roomData.fan ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Alarm</span>
                      <input
                        type="time"
                        value={roomData.alarm}
                        onChange={(e) => updateRoom(roomName, 'alarm', e.target.value)}
                        className="input-shape px-2 py-1 text-sm"
                      />
                    </div>
                  </>
                )}

                {roomName === 'kitchen' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Dishwasher</span>
                      <button
                        onClick={() => updateRoom(roomName, 'dishwasher', !roomData.dishwasher)}
                        className={`w-12 h-6 rounded-full transition-all duration-300 ${
                          roomData.dishwasher ? 'bg-green-400' : 'bg-neutral-300 dark:bg-neutral-600'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                          roomData.dishwasher ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Coffee Maker</span>
                      <button
                        onClick={() => updateRoom(roomName, 'coffee_maker', !roomData.coffee_maker)}
                        className={`w-12 h-6 rounded-full transition-all duration-300 ${
                          roomData.coffee_maker ? 'bg-amber-400' : 'bg-neutral-300 dark:bg-neutral-600'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                          roomData.coffee_maker ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                  </>
                )}

                {roomName === 'bathroom' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Water Heater</span>
                      <button
                        onClick={() => updateRoom(roomName, 'water_heater', !roomData.water_heater)}
                        className={`w-12 h-6 rounded-full transition-all duration-300 ${
                          roomData.water_heater ? 'bg-red-400' : 'bg-neutral-300 dark:bg-neutral-600'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                          roomData.water_heater ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Ventilation</span>
                      <button
                        onClick={() => updateRoom(roomName, 'ventilation', !roomData.ventilation)}
                        className={`w-12 h-6 rounded-full transition-all duration-300 ${
                          roomData.ventilation ? 'bg-blue-400' : 'bg-neutral-300 dark:bg-neutral-600'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                          roomData.ventilation ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                  </>
                )}

                {roomName === 'office' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Computer</span>
                      <button
                        onClick={() => updateRoom(roomName, 'computer', !roomData.computer)}
                        className={`w-12 h-6 rounded-full transition-all duration-300 ${
                          roomData.computer ? 'bg-blue-400' : 'bg-neutral-300 dark:bg-neutral-600'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                          roomData.computer ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Air Purifier</span>
                      <button
                        onClick={() => updateRoom(roomName, 'air_purifier', !roomData.air_purifier)}
                        className={`w-12 h-6 rounded-full transition-all duration-300 ${
                          roomData.air_purifier ? 'bg-green-400' : 'bg-neutral-300 dark:bg-neutral-600'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                          roomData.air_purifier ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                  </>
                )}

                {roomName === 'garage' && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Door</span>
                      <button
                        onClick={() => updateRoom(roomName, 'door', roomData.door === 'open' ? 'closed' : 'open')}
                        className="button-shape px-3 py-1 bg-neutral-100 dark:bg-neutral-700 text-sm"
                      >
                        {roomData.door}
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-neutral-600 dark:text-neutral-400">Security</span>
                      <button
                        onClick={() => updateRoom(roomName, 'security', !roomData.security)}
                        className={`w-12 h-6 rounded-full transition-all duration-300 ${
                          roomData.security ? 'bg-red-400' : 'bg-neutral-300 dark:bg-neutral-600'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
                          roomData.security ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
