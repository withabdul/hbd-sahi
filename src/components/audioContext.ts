import { createContext, useContext } from 'react';

export const AudioContext = createContext<{
  isPlaying: boolean;
  playAudio: () => void;
  pauseAudio: () => void;
}>({
  isPlaying: false,
  playAudio: () => {},
  pauseAudio: () => {},
});

export const useAudio = () => useContext(AudioContext);
