import React, { useState } from 'react';
import { CopyIcon } from './icons/CopyIcon';
import { CheckIcon } from './icons/CheckIcon';
import { PasswordStrengthIndicator } from './PasswordStrengthIndicator';

interface PasswordDisplayProps {
  passwords: string[];
}

export const PasswordDisplay: React.FC<PasswordDisplayProps> = ({ passwords }) => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (password: string, index: number) => {
    navigator.clipboard.writeText(password);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (passwords.length === 0) {
    return (
      <div className="text-center py-10 px-4 border-2 border-dashed border-border-color rounded-lg">
        <p className="text-text-secondary">Twoje wygenerowane hasła pojawią się tutaj.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {passwords.map((password, index) => (
        <div 
          key={index} 
          className="bg-background p-3 rounded-lg flex flex-col sm:flex-row items-center sm:justify-between gap-3 border border-transparent hover:border-primary/50 transition-all"
        >
          <span className="text-text-main font-mono text-lg break-all w-full sm:w-auto sm:flex-grow">{password}</span>
          <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
            <PasswordStrengthIndicator password={password} />
            <button
              onClick={() => handleCopy(password, index)}
              className="p-2 rounded-md hover:bg-primary/20 text-text-secondary hover:text-text-main focus:outline-none focus:ring-2 focus:ring-primary transition-colors flex-shrink-0"
              aria-label="Kopiuj hasło"
            >
              {copiedIndex === index ? (
                <CheckIcon className="w-5 h-5 text-primary" />
              ) : (
                <CopyIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};