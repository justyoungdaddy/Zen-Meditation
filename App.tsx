
import React, { useState } from 'react';
import { Category } from './types';
import CategorySelection from './components/CategorySelection';
import MeditationPlayer from './components/MeditationPlayer';

const App: React.FC = () => {
  const [category, setCategory] = useState<Category | null>(null);

  return (
    <div className="min-h-screen font-sans text-brand-text flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 transition-all duration-500">
      <header className="absolute top-0 left-0 w-full p-6 text-center z-10">
        <h1 className="font-serif text-3xl sm:text-4xl text-brand-accent tracking-wider">Aura Meditation</h1>
      </header>
      <main className="w-full max-w-5xl mt-16 sm:mt-20">
        {category === null ? (
          <CategorySelection onSelectCategory={setCategory} />
        ) : (
          <MeditationPlayer category={category} onBack={() => setCategory(null)} />
        )}
      </main>
    </div>
  );
};

export default App;
