import { TestSettings } from '../App';

const commonWords = [
  'the', 'quick', 'brown', 'fox', 'jumps', 'over', 'lazy', 'dog', 'and', 'runs', 'away',
  'with', 'great', 'speed', 'through', 'forest', 'while', 'chasing', 'small', 'rabbit',
  'under', 'bright', 'moon', 'light', 'across', 'green', 'field', 'near', 'old', 'tree',
  'beside', 'clear', 'water', 'where', 'birds', 'sing', 'beautiful', 'songs', 'every',
  'morning', 'when', 'sun', 'rises', 'above', 'tall', 'mountains', 'beyond', 'horizon',
  'people', 'work', 'hard', 'build', 'better', 'world', 'their', 'children', 'future',
  'generations', 'hope', 'peace', 'love', 'understanding', 'among', 'all', 'nations',
  'technology', 'helps', 'connect', 'everyone', 'around', 'globe', 'making', 'communication',
  'easier', 'faster', 'more', 'efficient', 'than', 'ever', 'before', 'time', 'history',
  'learning', 'education', 'important', 'development', 'human', 'society', 'progress'
];

const quotes = [
  'The only way to do great work is to love what you do.',
  'Innovation distinguishes between a leader and a follower.',
  'Life is what happens to you while you are busy making other plans.',
  'The future belongs to those who believe in the beauty of their dreams.',
  'It is during our darkest moments that we must focus to see the light.',
  'Success is not final, failure is not fatal, it is the courage to continue that counts.',
  'The only impossible journey is the one you never begin.',
  'In the middle of difficulty lies opportunity.',
  'Believe you can and you are halfway there.',
  'The best time to plant a tree was twenty years ago. The second best time is now.'
];

function generateWords(count: number): string {
  const words = [];
  for (let i = 0; i < count; i++) {
    words.push(commonWords[Math.floor(Math.random() * commonWords.length)]);
  }
  return words.join(' ');
}

function generateQuote(): string {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

function generateNumbers(length: number): string {
  const numbers = [];
  for (let i = 0; i < length; i++) {
    if (i % 6 === 5) {
      numbers.push(' '); // Add spaces every 5 digits
    } else {
      numbers.push(Math.floor(Math.random() * 10).toString());
    }
  }
  return numbers.join('').trim();
}

export function generateText(settings: TestSettings): string {
  switch (settings.mode) {
    case 'words':
      return generateWords(settings.wordCount || 50);
    case 'quotes':
      return generateQuote();
    case 'numbers':
      return generateNumbers(100);
    default:
      return generateWords(50);
  }
}