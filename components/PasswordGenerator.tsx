import React, { useState, useCallback } from 'react';
import { generateMultiplePasswords } from '../services/passwordService';
import { PasswordDisplay } from './PasswordDisplay';
import { Button } from './Button';
import { DownloadIcon } from './icons/DownloadIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { DEFAULT_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH, MAX_PASSWORD_LENGTH } from '../constants';

export const PasswordGenerator: React.FC = () => {
  const [numberOfPasswords, setNumberOfPasswords] = useState<number>(5);
  const [passwordLength, setPasswordLength] = useState<number>(DEFAULT_PASSWORD_LENGTH);
  const [excludedChars, setExcludedChars] = useState<string>("#$%^&;,.[]{}'|?");
  const [passwords, setPasswords] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(() => {
    if (numberOfPasswords <= 0 || numberOfPasswords > 150) {
      setError('Proszę wprowadzić liczbę od 1 do 150.');
      setPasswords([]);
      return;
    }
    setError(null);
    const newPasswords = generateMultiplePasswords(numberOfPasswords, passwordLength, excludedChars);
    setPasswords(newPasswords);
  }, [numberOfPasswords, passwordLength, excludedChars]);

  const handleDownloadCsv = () => {
    if (passwords.length === 0) return;
    const csvContent = passwords.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.href) {
      URL.revokeObjectURL(link.href);
    }
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', 'passwords.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-card p-6 sm:p-8 rounded-xl shadow-2xl border border-border-color">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 items-center">
        <div className="relative">
          <label htmlFor="password-count" className="absolute -top-2.5 left-3 px-1 bg-card text-xs text-text-secondary">
            Ile haseł?
          </label>
          <input
            id="password-count"
            type="number"
            value={numberOfPasswords}
            onChange={(e) => setNumberOfPasswords(parseInt(e.target.value, 10))}
            min="1"
            max="150"
            className="w-full bg-background border border-border-color rounded-md px-4 py-3 text-text-main focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
            placeholder="np. 5"
          />
        </div>
        <div className="flex flex-col gap-2">
            <div className="flex justify-between items-baseline">
                <label htmlFor="password-length" className="text-sm text-text-secondary">
                    Długość hasła
                </label>
                <span className="font-bold text-primary text-lg tabular-nums">{passwordLength}</span>
            </div>
            <input
                id="password-length"
                type="range"
                min={MIN_PASSWORD_LENGTH}
                max={MAX_PASSWORD_LENGTH}
                value={passwordLength}
                onChange={(e) => setPasswordLength(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
                aria-label={`Długość hasła, aktualnie ${passwordLength} znaków`}
            />
        </div>
      </div>
      
      <div className="relative mb-6">
        <label htmlFor="excluded-chars" className="absolute -top-2.5 left-3 px-1 bg-card text-xs text-text-secondary">
          Wyklucz znaki
        </label>
        <input
          id="excluded-chars"
          type="text"
          value={excludedChars}
          onChange={(e) => setExcludedChars(e.target.value)}
          className="w-full bg-background border border-border-color rounded-md px-4 py-3 text-text-main focus:ring-2 focus:ring-primary focus:border-primary outline-none transition"
          placeholder="np. oO0lI1"
          aria-label="Znaki do wykluczenia"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <Button onClick={handleGenerate} className="w-full sm:w-auto flex-grow">
                <SparklesIcon className="w-5 h-5 mr-2" />
                Generuj
            </Button>
            {passwords.length > 0 && (
            <Button onClick={handleDownloadCsv} variant="secondary" className="w-full sm:w-auto flex-grow">
                <DownloadIcon className="w-5 h-5 mr-2" />
                Pobierz CSV
            </Button>
            )}
      </div>
      
      {error && <p className="text-red-400 text-center mb-4">{error}</p>}

      <PasswordDisplay passwords={passwords} />
    </div>
  );
};