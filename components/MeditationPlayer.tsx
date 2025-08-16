
import React, { useState } from 'react';
import { Category } from '../types';
import { TRACKS, CATEGORY_DETAILS } from '../constants';
import Player from './Player';
import { BackIcon } from './icons';

interface MeditationPlayerProps {
  category: Category;
  onBack: () => void;
}

const MeditationPlayer: React.FC<MeditationPlayerProps> = ({ category, onBack }) => {
  const [currentlyPlaying, setCurrentlyPlaying] = useState<string | null>(null);
  const tracks = TRACKS[category];
  const details = CATEGORY_DETAILS[category];

  const handlePlay = (trackUrl: string) => {
    setCurrentlyPlaying(trackUrl);
  };

  const handlePause = () => {
    setCurrentlyPlaying(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      <div className="flex items-center mb-8">
        <button
          onClick={onBack}
          className="p-2 rounded-full text-brand-accent hover:bg-brand-secondary transition-colors"
          aria-label="Go back"
        >
          <BackIcon />
        </button>
        <div className="ml-4">
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-accent">{details.title}</h2>
            <p className="font-sans text-brand-text mt-1">{details.description}</p>
        </div>
      </div>
      <div className="space-y-6">
        {tracks.map((track) => (
          <Player
            key={track.url}
            track={track}
            isPlaying={currentlyPlaying === track.url}
            onPlay={() => handlePlay(track.url)}
            onPause={handlePause}
          />
        ))}
      </div>
    </div>
  );
};

export default MeditationPlayer;
