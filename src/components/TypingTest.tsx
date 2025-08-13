import { useEffect, useRef } from 'react';

interface TypingTestProps {
  text: string;
  currentIndex: number;
  userInput: string;
  onKeyPress: (event: KeyboardEvent) => void;
  isActive: boolean;
}

export function TypingTest({ text, currentIndex, userInput, onKeyPress, isActive }: TypingTestProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      onKeyPress(event);
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [onKeyPress]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.focus();
    }
  }, []);

  const renderText = () => {
    return text.split('').map((char, index) => {
      let className = 'relative ';
      
      if (index < userInput.length) {
        // Character has been typed
        if (userInput[index] === char) {
          className += 'text-green-400'; // Correct
        } else {
          className += 'text-red-400 bg-red-900 bg-opacity-30'; // Incorrect
        }
      } else if (index === currentIndex && isActive) {
        // Current character to type
        className += 'text-yellow-400 bg-yellow-400 bg-opacity-20 animate-pulse';
      } else {
        // Not yet typed
        className += 'text-gray-500';
      }

      return (
        <span key={index} className={className}>
          {char}
        </span>
      );
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div
        ref={containerRef}
        tabIndex={0}
        className="focus:outline-none"
      >
        <div className="bg-gray-800 rounded-lg p-8 mb-6 min-h-[200px] flex items-center">
          <div className="text-2xl leading-relaxed font-mono tracking-wide select-none">
            {renderText()}
          </div>
        </div>
        
        {!isActive && (
          <div className="text-center text-gray-400 mt-4">
            <p>Click here or start typing to begin the test</p>
          </div>
        )}
      </div>
    </div>
  );
}