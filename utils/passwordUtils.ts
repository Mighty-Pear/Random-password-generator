import { LOWERCASE_CHARS, UPPERCASE_CHARS, NUMBER_CHARS, SPECIAL_CHARS } from '../constants';

export interface PasswordStrength {
  score: number; // 0-4
  label: string;
  color: string; // Tailwind bg color class
}

export const calculatePasswordStrength = (password: string): PasswordStrength => {
  let score = 0;

  if ([...password].some(char => LOWERCASE_CHARS.includes(char))) {
    score++;
  }
  if ([...password].some(char => UPPERCASE_CHARS.includes(char))) {
    score++;
  }
  if ([...password].some(char => NUMBER_CHARS.includes(char))) {
    score++;
  }
  if ([...password].some(char => SPECIAL_CHARS.includes(char))) {
    score++;
  }
  
  // Penalize short passwords regardless of complexity
  if (password.length < 8 && score >= 3) {
    score = 2;
  }

  switch (score) {
    case 0:
    case 1:
      return { score, label: 'Słabe', color: 'bg-red-500' };
    case 2:
      return { score, label: 'Średnie', color: 'bg-yellow-500' };
    case 3:
      return { score, label: 'Silne', color: 'bg-teal-400' };
    case 4:
      return { score, label: 'Bardzo Silne', color: 'bg-primary' };
    default:
      return { score: 0, label: 'Słabe', color: 'bg-red-500' };
  }
};