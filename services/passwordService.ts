import { DEFAULT_PASSWORD_LENGTH, LOWERCASE_CHARS, UPPERCASE_CHARS, NUMBER_CHARS, SPECIAL_CHARS } from '../constants';

const getRandomChar = (charset: string): string => {
  const randomIndex = Math.floor(Math.random() * charset.length);
  return charset[randomIndex];
};

const shuffleString = (str: string): string => {
  const array = str.split('');
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array.join('');
};

export const generatePassword = (length: number = DEFAULT_PASSWORD_LENGTH, excludedChars: string = ''): string => {
  const excludedSet = new Set(excludedChars.split(''));
  const filter = (charset: string) => [...charset].filter(c => !excludedSet.has(c)).join('');

  const availableCharsets = [
    filter(LOWERCASE_CHARS),
    filter(UPPERCASE_CHARS),
    filter(NUMBER_CHARS),
    filter(SPECIAL_CHARS),
  ].filter(set => set.length > 0);
  
  if (availableCharsets.length === 0) {
      return '';
  }
  
  const guaranteedChars: string[] = [];
  if (length >= availableCharsets.length) {
      availableCharsets.forEach(charset => {
          guaranteedChars.push(getRandomChar(charset));
      });
  }

  const allChars = availableCharsets.join('');
  if (allChars.length === 0) return '';

  let remainingChars = '';
  const remainingLength = length - guaranteedChars.length;
  for (let i = 0; i < remainingLength; i++) {
    remainingChars += getRandomChar(allChars);
  }

  const combinedChars = guaranteedChars.join('') + remainingChars;
  
  return shuffleString(combinedChars);
};

export const generateMultiplePasswords = (count: number, length: number, excludedChars: string): string[] => {
  if (count <= 0) return [];
  return Array.from({ length: count }, () => generatePassword(length, excludedChars));
};