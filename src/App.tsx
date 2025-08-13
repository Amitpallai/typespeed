import { useState, useEffect, useCallback } from 'react';
import { RotateCcw, Clock, Target, Zap, Award } from 'lucide-react';
import { TestConfig } from './components/TestConfig';
import { TypingTest } from './components/TypingTest';
import { Results } from './components/Results';
import { useTypingTest } from './hooks/useTypingTest';

export interface TestSettings {
  mode: 'words' | 'quotes' | 'numbers';
  duration: number;
  wordCount?: number;
}

function App() {
  const [testSettings, setTestSettings] = useState<TestSettings>({
    mode: 'words',
    duration: 30,
    wordCount: 50
  });

  const [showResults, setShowResults] = useState(false);
  const [testKey, setTestKey] = useState(0);

  const {
    text,
    currentIndex,
    userInput,
    isActive,
    timeLeft,
    wpm,
    accuracy,
    errors,
    isComplete,
    resetTest,
    results
  } = useTypingTest(testSettings);

  const handleRestart = useCallback(() => {
    resetTest();
    setShowResults(false);
    setTestKey(prev => prev + 1);
  }, [resetTest]);

  const handleSettingsChange = useCallback((settings: TestSettings) => {
    setTestSettings(settings);
    setShowResults(false);
    setTestKey(prev => prev + 1);
  }, []);

  useEffect(() => {
    if (isComplete && results) {
      setShowResults(true);
    }
  }, [isComplete, results]);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-2 text-yellow-400">TypeSpeed</h1>
          <p className="text-gray-400">Test your typing speed and accuracy</p>
        </header>

        {/* Test Configuration - show only if not active and not results */}
        {!isActive && !showResults && (
          <TestConfig
            settings={testSettings}
            onSettingsChange={handleSettingsChange}
            isActive={isActive}
          />
        )}

        {/* Stats Bar */}
        {!showResults && (
          <div className="flex justify-center items-center space-x-8 mb-8">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-blue-400" />
              <span className="text-lg font-mono">
                {testSettings.mode === 'words'
                  ? `${Math.max(0, timeLeft)}s`
                  : `${timeLeft}s`}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-green-400" />
              <span className="text-lg font-mono">{wpm} WPM</span>
            </div>
            <div className="flex items-center space-x-2">
              <Target className="w-5 h-5 text-purple-400" />
              <span className="text-lg font-mono">{accuracy}%</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-red-400" />
              <span className="text-lg font-mono">{errors} errors</span>
            </div>
          </div>
        )}

        {/* Typing Test / Results */}
        {!showResults ? (
          <TypingTest
            key={testKey}
            text={text}
            onKeyPress={() => {}}
            currentIndex={currentIndex}
            userInput={userInput}
            isActive={isActive}
          />
        ) : (
          <Results results={results!} onRestart={handleRestart} />
        )}

        {/* Restart Button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={handleRestart}
            className="flex items-center space-x-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors duration-200"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Restart Test</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
