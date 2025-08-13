import { Trophy, Target, Clock, AlertTriangle, Zap, BarChart3 } from 'lucide-react';
import { TestResults } from '../hooks/useTypingTest';

interface ResultsProps {
  results: TestResults;
  onRestart: () => void;
}

export function Results({ results, onRestart }: ResultsProps) {
  const {
    wpm,
    rawWpm,
    accuracy,
    errors,
    correctChars,
    totalChars,
    timeTaken
  } = results;

  const getPerformanceLevel = (wpm: number): { level: string; color: string } => {
    if (wpm >= 70) return { level: 'Expert', color: 'text-yellow-400' };
    if (wpm >= 50) return { level: 'Advanced', color: 'text-green-400' };
    if (wpm >= 30) return { level: 'Intermediate', color: 'text-blue-400' };
    return { level: 'Beginner', color: 'text-gray-400' };
  };

  const performance = getPerformanceLevel(wpm);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-gray-800 rounded-lg p-8 mb-6">
        {/* Header */}
        <div className="text-center mb-8">
          <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Test Complete!</h2>
          <p className={`text-lg ${performance.color}`}>
            Performance Level: {performance.level}
          </p>
        </div>

        {/* Main Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Zap className="w-6 h-6 text-green-400 mr-2" />
              <span className="text-sm text-gray-400">WPM</span>
            </div>
            <div className="text-3xl font-bold text-green-400">{wpm}</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <BarChart3 className="w-6 h-6 text-blue-400 mr-2" />
              <span className="text-sm text-gray-400">Raw WPM</span>
            </div>
            <div className="text-3xl font-bold text-blue-400">{rawWpm}</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <Target className="w-6 h-6 text-purple-400 mr-2" />
              <span className="text-sm text-gray-400">Accuracy</span>
            </div>
            <div className="text-3xl font-bold text-purple-400">{accuracy}%</div>
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center mb-2">
              <AlertTriangle className="w-6 h-6 text-red-400 mr-2" />
              <span className="text-sm text-gray-400">Errors</span>
            </div>
            <div className="text-3xl font-bold text-red-400">{errors}</div>
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-700 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Clock className="w-5 h-5 text-gray-400 mr-2" />
              <span className="text-sm text-gray-400">Time</span>
            </div>
            <div className="text-xl font-semibold">{timeTaken}s</div>
          </div>

          <div className="bg-gray-700 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <Target className="w-5 h-5 text-gray-400 mr-2" />
              <span className="text-sm text-gray-400">Correct Characters</span>
            </div>
            <div className="text-xl font-semibold text-green-400">{correctChars}</div>
          </div>

          <div className="bg-gray-700 rounded-lg p-4">
            <div className="flex items-center mb-2">
              <BarChart3 className="w-5 h-5 text-gray-400 mr-2" />
              <span className="text-sm text-gray-400">Total Characters</span>
            </div>
            <div className="text-xl font-semibold">{totalChars}</div>
          </div>
        </div>

        {/* Accuracy Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Accuracy</span>
            <span>{accuracy}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-purple-500 to-purple-400 h-3 rounded-full transition-all duration-1000"
              style={{ width: `${accuracy}%` }}
            ></div>
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center">
          <button
            onClick={onRestart}
            className="px-8 py-3 bg-yellow-500 text-gray-900 font-semibold rounded-lg hover:bg-yellow-400 transition-colors duration-200"
          >
            Take Another Test
          </button>
        </div>
      </div>
    </div>
  );
}