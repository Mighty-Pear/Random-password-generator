import React from 'react';
import { calculatePasswordStrength } from '../utils/passwordUtils';

interface PasswordStrengthIndicatorProps {
  password: string;
}

export const PasswordStrengthIndicator: React.FC<PasswordStrengthIndicatorProps> = ({ password }) => {
  const strength = calculatePasswordStrength(password);

  return (
    <div className="flex items-center gap-2 w-36" aria-label={`Siła hasła: ${strength.label}`}>
      <div className="w-full flex gap-1 h-1.5 rounded-full" title={`Wynik: ${strength.score} na 4`}>
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className={`w-1/4 h-full rounded-full transition-colors ${
              index < strength.score ? strength.color : 'bg-border-color'
            }`}
          ></div>
        ))}
      </div>
      <span className="text-xs font-medium text-text-secondary w-20 text-left">{strength.label}</span>
    </div>
  );
};