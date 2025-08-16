
import React, { useState, useRef, useEffect } from 'react';
import { Track } from '../types';
import { PlayIcon, PauseIcon } from './icons';

interface PlayerProps {
  track: Track;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
}

const Player: React.FC<PlayerProps> = ({ track, isPlaying, onPlay, onPause }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const progressBarRef = useRef<HTMLInputElement>(null);

  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const formatTime = (timeInSeconds: number): string => {
    if (isNaN(timeInSeconds)) return '0:00';
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };
  
  const onLoadedMetadata = () => {
    if (audioRef.current) {
        setDuration(audioRef.current.duration);
    }
  };

  const onTimeUpdate = () => {
      if (progressBarRef.current && audioRef.current) {
          setCurrentTime(audioRef.current.currentTime);
          progressBarRef.current.value = String(audioRef.current.currentTime);
      }
  };

  const handleProgressChange = () => {
      if (audioRef.current && progressBarRef.current) {
          audioRef.current.currentTime = Number(progressBarRef.current.value);
      }
  };
  
  const onEnded = () => {
    onPause();
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.addEventListener('loadedmetadata', onLoadedMetadata);
      audio.addEventListener('timeupdate', onTimeUpdate);
      audio.addEventListener('ended', onEnded);
    }
    
    return () => {
      if (audio) {
        audio.removeEventListener('loadedmetadata', onLoadedMetadata);
        audio.removeEventListener('timeupdate', onTimeUpdate);
        audio.removeEventListener('ended', onEnded);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 


  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(error => console.error("Error playing audio:", error));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying]);
  
  useEffect(() => {
    if(progressBarRef.current && duration > 0){
        progressBarRef.current.max = String(duration);
    }
  }, [duration])

  const togglePlayPause = () => {
    if (isPlaying) {
      onPause();
    } else {
      onPlay();
    }
  };

  return (
    <div className="bg-white/50 backdrop-blur-sm p-4 sm:p-6 rounded-lg shadow-md border border-white/20">
      <audio ref={audioRef} src={track.url} preload="metadata" />
      <div className="flex items-center">
        <button
          onClick={togglePlayPause}
          className="text-brand-primary hover:text-brand-accent transition-colors focus:outline-none"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>
        <div className="ml-4 flex-grow">
          <h3 className="font-serif text-xl text-brand-text font-semibold">{track.title}</h3>
          <div className="flex items-center mt-2 space-x-2 text-sm text-brand-text/80">
            <span>{formatTime(currentTime)}</span>
            <input
              ref={progressBarRef}
              type="range"
              defaultValue="0"
              onChange={handleProgressChange}
              className="w-full"
            />
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;
