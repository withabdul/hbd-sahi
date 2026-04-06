import React from 'react';
import { AudioProvider } from './AudioController';
import FoldedCard from './FoldedCard';
import FilmStrip from './FilmStrip';
import Tracklist from './Tracklist';
import CursorTrail from './CursorTrail';
import ConfettiHearts from './ConfettiHearts';

const BirthdayApp = () => {
  return (
    <AudioProvider>
      <CursorTrail />
      <ConfettiHearts />
      
      <main className="relative z-10 px-4 py-20 flex flex-col items-center min-h-screen">
        {/* Header / Intro - More subtle */}
        <header className="text-center mb-20 max-w-xl">
          <h1 className="text-2xl font-sans font-black uppercase tracking-tighter mb-4">
            happy birthday
          </h1>
          <p className="text-sm font-mono italic opacity-60">
            "fully as I am, with everything you are"
          </p>
        </header>

        {/* Centerpiece: Folded Card */}
        <section className="w-full max-w-4xl">
          <FoldedCard />
        </section>

        {/* Unrolling Film Strip */}
        <section className="w-full max-w-4xl">
          <FilmStrip />
        </section>

        {/* Tracklist Memories */}
        <section className="w-full max-w-4xl">
          <Tracklist />
        </section>

        {/* Footer */}
        <footer 
          className="mt-32 pb-20 text-center opacity-70 cursor-pointer footer-confetti-trigger"
          onClick={() => window.dispatchEvent(new CustomEvent('trigger-full-confetti'))}
        >
          <p className="font-mono text-lg uppercase tracking-widest">
            built in love, Shohih Abdul
          </p>
        </footer>
      </main>
    </AudioProvider>
  );
};

export default BirthdayApp;
