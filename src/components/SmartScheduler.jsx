import { useState, useEffect } from 'react';

export default function SmartScheduler() {
  const [schedules, setSchedules] = useState([
    { id: 1, time: '07:00', action: 'Turn on bedroom lights', enabled: true, device: 'lights' },
    { id: 2, time: '08:30', action: 'Set temperature to 22°C', enabled: true, device: 'temperature' },
    { id: 3, time: '22:00', action: 'Activate security system', enabled: true, device: 'security' },
    { id: 4, time: '23:00', action: 'Turn off all lights', enabled: false, device: 'lights' }
  ]);

  const [newSchedule, setNewSchedule] = useState({
    time: '',
    action: '',
    device: 'lights'
  });

  const [showAddForm, setShowAddForm] = useState(false);

  const toggleSchedule = (id) => {
    setSchedules(prev => prev.map(schedule => 
      schedule.id === id ? { ...schedule, enabled: !schedule.enabled } : schedule
    ));
  };

  const deleteSchedule = (id) => {
    setSchedules(prev => prev.filter(schedule => schedule.id !== id));
  };

  const addSchedule = (e) => {
    e.preventDefault();
    if (newSchedule.time && newSchedule.action) {
      const schedule = {
        id: Date.now(),
        time: newSchedule.time,
        action: newSchedule.action,
        enabled: true,
        device: newSchedule.device
      };
      setSchedules(prev => [...prev, schedule].sort((a, b) => a.time.localeCompare(b.time)));
      setNewSchedule({ time: '', action: '', device: 'lights' });
      setShowAddForm(false);
    }
  };

  const getDeviceIcon = (device) => {
    switch (device) {
      case 'lights':
        return '💡';
      case 'temperature':
        return '🌡️';
      case 'security':
        return '🔒';
      default:
        return '⚙️';
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Smart Scheduler
        </h3>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition-colors"
        >
          {showAddForm ? 'Cancel' : 'Add Schedule'}
        </button>
      </div>

      {showAddForm && (
        <form onSubmit={addSchedule} className="mb-6 p-4 bg-gray-50 dark:bg-neutral-700 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Time</label>
              <input
                type="time"
                value={newSchedule.time}
                onChange={(e) => setNewSchedule(prev => ({ ...prev, time: e.target.value }))}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Device</label>
              <select
                value={newSchedule.device}
                onChange={(e) => setNewSchedule(prev => ({ ...prev, device: e.target.value }))}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              >
                <option value="lights">Lights</option>
                <option value="temperature">Temperature</option>
                <option value="security">Security</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Action</label>
              <input
                type="text"
                value={newSchedule.action}
                onChange={(e) => setNewSchedule(prev => ({ ...prev, action: e.target.value }))}
                placeholder="e.g., Turn on living room lights"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-4 px-4 py-2 bg-green-500 text-white rounded text-sm hover:bg-green-600 transition-colors"
          >
            Add Schedule
          </button>
        </form>
      )}

      <div className="space-y-3">
        {schedules.map(schedule => (
          <div
            key={schedule.id}
            className={`flex items-center justify-between p-3 rounded-lg border ${
              schedule.enabled 
                ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' 
                : 'bg-gray-50 dark:bg-neutral-700 border-gray-200 dark:border-neutral-600'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{getDeviceIcon(schedule.device)}</span>
              <div>
                <div className="font-medium text-lg">{schedule.time}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{schedule.action}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleSchedule(schedule.id)}
                className={`w-12 h-6 rounded-full transition-colors ${
                  schedule.enabled ? 'bg-green-500' : 'bg-gray-300'
                }`}
              >
                <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                  schedule.enabled ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
              
              <button
                onClick={() => deleteSchedule(schedule.id)}
                className="p-1 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 rounded"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {schedules.length === 0 && (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          <div className="text-4xl mb-2">⏰</div>
          <p>No schedules set up yet</p>
          <p className="text-sm">Add your first automated schedule above</p>
        </div>
      )}
    </div>
  );
}
