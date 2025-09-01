import React from 'react';
import { PasswordGenerator } from './components/PasswordGenerator';
import { GithubIcon } from './components/icons/GithubIcon';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-text-main flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-2">Generator Bezpiecznych Haseł</h1>
          <p className="text-lg text-text-secondary">Generuj silne, losowe hasła, aby chronić swoje konta.</p>
        </header>

        <main>
          <PasswordGenerator />
        </main>

        <footer className="text-center mt-12 text-text-secondary/60">
            <a href="https://github.com/your-repo" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-primary transition-colors">
                <GithubIcon className="w-5 h-5" />
                <span>Zobacz na GitHub</span>
            </a>
        </footer>
      </div>
    </div>
  );
};

export default App;