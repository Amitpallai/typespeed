import { TestSettings } from '../App';

interface TestConfigProps {
  settings: TestSettings;
  onSettingsChange: (settings: TestSettings) => void;
  isActive: boolean;
}

export function TestConfig({ settings, onSettingsChange, isActive }: TestConfigProps) {
  const modes = [
    { key: 'words' as const, label: 'Words' },
    { key: 'quotes' as const, label: 'Quotes' },
    { key: 'numbers' as const, label: 'Numbers' }
  ];

  const durations = [15, 30, 60, 120];

  const handleModeChange = (mode: 'words' | 'quotes' | 'numbers') => {
    onSettingsChange({ ...settings, mode });
  };

  const handleDurationChange = (duration: number) => {
    onSettingsChange({ ...settings, duration });
  };

  return (
    <div className="flex flex-col items-center space-y-6 mb-12">
      {/* Mode Selection */}
      <div className="flex space-x-2">
        {modes.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => handleModeChange(key)}
            disabled={isActive}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              settings.mode === key
                ? 'bg-yellow-500 text-gray-900'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            } ${isActive ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Duration Selection */}
      <div className="flex space-x-2">
        {durations.map((duration) => (
          <button
            key={duration}
            onClick={() => handleDurationChange(duration)}
            disabled={isActive}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              settings.duration === duration
                ? 'bg-blue-500 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            } ${isActive ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {duration}s
          </button>
        ))}
      </div>
    </div>
  );
}