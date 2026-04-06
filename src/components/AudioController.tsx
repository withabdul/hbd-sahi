import React, { useEffect, useRef, useState } from 'react';
import { AudioContext } from './audioContext';

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const initAudio = () => {
    if (!audioRef.current && typeof window !== 'undefined') {
      console.log("Initializing audio...");
      const audio = new Audio('/audio/everything_u_are.mp3');
      audio.loop = true;
      audio.preload = "auto";
      audioRef.current = audio;
    }
  };

  useEffect(() => {
    initAudio();
  }, []);

  const playAudio = () => {
    // Re-init if for some reason it's null
    if (!audioRef.current) initAudio();
    
    if (audioRef.current && !isPlaying) {
      console.log("Attempting to play audio...");
      audioRef.current.play()
        .then(() => {
          console.log("Playback started successfully");
          setIsPlaying(true);
        })
        .catch(e => {
          console.error("Playback failed. Error:", e);
          // Try to play again after a short delay if it's a loading issue
          setTimeout(() => {
            audioRef.current?.play().then(() => setIsPlaying(true)).catch(err => console.error("Second attempt failed:", err));
          }, 1000);
        });
    }
  };

  const pauseAudio = () => {
    if (audioRef.current && isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <AudioContext.Provider value={{ isPlaying, playAudio, pauseAudio }}>
      {children}
    </AudioContext.Provider>
  );
};
