import { useState, useEffect, useCallback, useRef } from 'react';
import { TestSettings } from '../App';
import { generateText } from '../utils/textGenerator';

export interface TestResults {
  wpm: number;
  rawWpm: number;
  accuracy: number;
  errors: number;
  correctChars: number;
  totalChars: number;
  timeTaken: number;
}

export function useTypingTest(settings: TestSettings) {
  const [text, setText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(settings.duration);
  const [errors, setErrors] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [results, setResults] = useState<TestResults | null>(null);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const errorPositions = useRef<Set<number>>(new Set());

  // Generate new text when settings change
  useEffect(() => {
    setText(generateText(settings));
    resetTest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings]);

  const resetTest = useCallback(() => {
    setCurrentIndex(0);
    setUserInput('');
    setIsActive(false);
    setStartTime(null);
    setTimeLeft(settings.duration);
    setErrors(0);
    setIsComplete(false);
    setResults(null);
    errorPositions.current.clear();

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [settings.duration]);

  const calculateStats = useCallback(() => {
    if (!startTime) {
      return { wpm: 0, rawWpm: 0, accuracy: 100, correctChars: 0, totalChars: 0 };
    }

    const timeElapsed = (Date.now() - startTime) / 1000 / 60;
    const correctChars = userInput.split('').filter((char, index) => char === text[index]).length;
    const totalChars = userInput.length;

    const rawWpm = Math.round(totalChars / 5 / timeElapsed) || 0;
    const wpm = Math.round(correctChars / 5 / timeElapsed) || 0;
    const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;

    return { wpm, rawWpm, accuracy, correctChars, totalChars };
  }, [userInput, text, startTime]);

  const finishTest = useCallback(() => {
    if (!startTime) return;

    setIsActive(false);
    setIsComplete(true);

    const timeTaken = settings.duration - timeLeft;
    const stats = calculateStats();

    setResults({
      ...stats,
      errors,
      timeTaken
    });

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [startTime, settings.duration, timeLeft, calculateStats, errors]);

  // ✅ Fixed timer — keeps running once started
  useEffect(() => {
    if (isActive && timeLeft > 0 && !intervalRef.current) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            intervalRef.current = null;
            finishTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    if (timeLeft === 0 || isComplete) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
  }, [isActive, timeLeft, finishTest, isComplete]);

  const handleKeyPress = useCallback(
    (event: KeyboardEvent) => {
      if (isComplete) return;

      if (!isActive && !startTime) {
        setIsActive(true);
        setStartTime(Date.now());
      }

      if (event.key === 'Backspace') {
        event.preventDefault();
        if (userInput.length > 0) {
          const newInput = userInput.slice(0, -1);
          setUserInput(newInput);
          setCurrentIndex(newInput.length);
        }
        return;
      }

      if (event.key.length === 1) {
        event.preventDefault();

        if (currentIndex < text.length) {
          const newInput = userInput + event.key;
          const isCorrect = event.key === text[currentIndex];

          if (!isCorrect) {
            if (!errorPositions.current.has(currentIndex)) {
              setErrors((prev) => prev + 1);
              errorPositions.current.add(currentIndex);
            }
          }

          setUserInput(newInput);
          setCurrentIndex(currentIndex + 1);

          if (currentIndex + 1 >= text.length) {
            finishTest();
          }
        }
      }
    },
    [currentIndex, text, userInput, isActive, startTime, isComplete, finishTest]
  );

  // ✅ Automatically attach/detach key listener
  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  const currentStats = calculateStats();

  return {
    text,
    currentIndex,
    userInput,
    isActive,
    timeLeft,
    wpm: currentStats.wpm,
    accuracy: currentStats.accuracy,
    errors,
    isComplete,
    results,
    resetTest
  };
}
