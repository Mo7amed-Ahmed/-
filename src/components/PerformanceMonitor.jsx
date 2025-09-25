import { useState, useEffect } from 'react';

export default function PerformanceMonitor() {
  const [metrics, setMetrics] = useState({
    cpuUsage: 45,
    memoryUsage: 62,
    networkSpeed: 125,
    responseTime: 23,
    uptime: '99.8%',
    activeDevices: 12
  });

  const [history, setHistory] = useState({
    cpu: [40, 42, 45, 43, 48, 45],
    memory: [58, 60, 62, 59, 65, 62],
    network: [120, 118, 125, 122, 130, 125]
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        cpuUsage: Math.max(0, Math.min(100, prev.cpuUsage + (Math.random() - 0.5) * 10)),
        memoryUsage: Math.max(0, Math.min(100, prev.memoryUsage + (Math.random() - 0.5) * 8)),
        networkSpeed: Math.max(0, prev.networkSpeed + (Math.random() - 0.5) * 20),
        responseTime: Math.max(1, prev.responseTime + (Math.random() - 0.5) * 5)
      }));

      setHistory(prev => ({
        cpu: [...prev.cpu.slice(-5), metrics.cpuUsage],
        memory: [...prev.memory.slice(-5), metrics.memoryUsage],
        network: [...prev.network.slice(-5), metrics.networkSpeed]
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, [metrics.cpuUsage, metrics.memoryUsage, metrics.networkSpeed]);

  const getStatusColor = (value, type) => {
    if (type === 'cpu' || type === 'memory') {
      if (value > 80) return 'text-red-500';
      if (value > 60) return 'text-yellow-500';
      return 'text-green-500';
    }
    return 'text-blue-500';
  };

  const getProgressColor = (value, type) => {
    if (type === 'cpu' || type === 'memory') {
      if (value > 80) return 'bg-red-500';
      if (value > 60) return 'bg-yellow-500';
      return 'bg-green-500';
    }
    return 'bg-blue-500';
  };

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
        <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        System Performance
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CPU Usage */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">CPU Usage</span>
            <span className={`text-sm font-bold ${getStatusColor(metrics.cpuUsage, 'cpu')}`}>
              {Math.round(metrics.cpuUsage)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-neutral-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(metrics.cpuUsage, 'cpu')}`}
              style={{ width: `${metrics.cpuUsage}%` }}
            />
          </div>
          <div className="flex gap-1 mt-2">
            {history.cpu.map((value, index) => (
              <div
                key={index}
                className="flex-1 bg-blue-200 dark:bg-blue-800 rounded"
                style={{ height: `${(value / 100) * 30}px` }}
              />
            ))}
          </div>
        </div>

        {/* Memory Usage */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Memory Usage</span>
            <span className={`text-sm font-bold ${getStatusColor(metrics.memoryUsage, 'memory')}`}>
              {Math.round(metrics.memoryUsage)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-neutral-700 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all duration-500 ${getProgressColor(metrics.memoryUsage, 'memory')}`}
              style={{ width: `${metrics.memoryUsage}%` }}
            />
          </div>
          <div className="flex gap-1 mt-2">
            {history.memory.map((value, index) => (
              <div
                key={index}
                className="flex-1 bg-purple-200 dark:bg-purple-800 rounded"
                style={{ height: `${(value / 100) * 30}px` }}
              />
            ))}
          </div>
        </div>

        {/* Network Speed */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Network Speed</span>
            <span className="text-sm font-bold text-blue-500">
              {Math.round(metrics.networkSpeed)} Mbps
            </span>
          </div>
          <div className="flex gap-1">
            {history.network.map((value, index) => (
              <div
                key={index}
                className="flex-1 bg-green-200 dark:bg-green-800 rounded"
                style={{ height: `${(value / 200) * 40}px` }}
              />
            ))}
          </div>
        </div>

        {/* Response Time */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">Response Time</span>
            <span className="text-sm font-bold text-green-500">
              {Math.round(metrics.responseTime)}ms
            </span>
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Average response time for device commands
          </div>
        </div>
      </div>

      {/* System Stats */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-neutral-700">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex justify-between">
            <span>System Uptime:</span>
            <span className="font-medium text-green-500">{metrics.uptime}</span>
          </div>
          <div className="flex justify-between">
            <span>Active Devices:</span>
            <span className="font-medium">{metrics.activeDevices}</span>
          </div>
          <div className="flex justify-between">
            <span>Last Update:</span>
            <span className="font-medium">{new Date().toLocaleTimeString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Status:</span>
            <span className="font-medium text-green-500">Optimal</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-4 flex gap-2">
        <button className="px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600 transition-colors">
          Optimize
        </button>
        <button className="px-3 py-1 bg-gray-500 text-white rounded text-xs hover:bg-gray-600 transition-colors">
          Restart Services
        </button>
      </div>
    </div>
  );
}
