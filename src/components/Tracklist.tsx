import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const tracks = [
  { id: 1, title: "first day we met.", date: "2026.01.07", image: "/images/our-sweetness/track1.jpg" },
  { id: 2, title: "memakan dimsum uma-yumcha", date: "2026.01.08", image: "/images/our-sweetness/track2.jpg" },
  { id: 3, title: "Makan shee-lit", date: "2026.01.09", image: "/images/our-sweetness/track3.jpg" },
  { id: 4, title: "First time maskeran bareng", date: "2026.01.10", image: "/images/our-sweetness/track4.jpg" },
  { id: 5, title: "Ice cream brazil", date: "2026.01.10", image: "/images/our-sweetness/track5.jpg" },
  { id: 6, title: "Nasi goreng dekat unsoed", date: "2026.03.05", image: "/images/our-sweetness/track6.jpg" },
  { id: 7, title: "Bunga di teratai", date: "2026.03.07", image: "/images/our-sweetness/track7.jpg" },
];

const Tracklist = () => {
  const [activeTrack, setActiveTrack] = useState<number | null>(null);

  return (
    <div className="relative max-w-2xl mx-auto my-32 p-12 border-2 border-black bg-white zine-shadow flex flex-col md:flex-row gap-8">
      <div className="flex-1">
        <h3 className="text-2xl font-sans font-black uppercase mb-8 border-b-2 border-black pb-2 text-left">
          Our Sweetness
        </h3>
        <ul className="space-y-4 font-mono text-sm">
          {tracks.map((track) => (
            <li
              key={track.id}
              className="group cursor-pointer flex justify-between items-center hover:translate-x-2 transition-transform"
              onMouseEnter={() => setActiveTrack(track.id)}
              onMouseLeave={() => setActiveTrack(null)}
              onClick={() => setActiveTrack(activeTrack === track.id ? null : track.id)}
            >
              <div className="flex items-center gap-4">
                <span className="opacity-30 text-[10px]">0{track.id}.</span>
                <span className="font-bold group-hover:bg-black group-hover:text-white px-2 py-1 transition-colors leading-tight text-left">
                  {track.title}
                </span>
              </div>
              <span className="opacity-50 text-[10px] tabular-nums hidden sm:inline">{track.date}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="w-full md:w-80 h-[400px] relative flex items-center justify-center border border-dashed border-black/20 overflow-hidden bg-bg-canvas">
        <AnimatePresence>
          {activeTrack && (
            <motion.div
              key={activeTrack}
              initial={{ y: 50, opacity: 0, rotate: -5 }}
              animate={{ y: 0, opacity: 1, rotate: 2 }}
              exit={{ y: -50, opacity: 0, rotate: 5 }}
              className="absolute w-72 bg-white p-3 zine-shadow border border-black/10"
            >
              <div className="aspect-square bg-black/5 overflow-hidden mb-3">
                <img
                  src={tracks.find(t => t.id === activeTrack)?.image}
                  className="object-cover w-full h-full transition-transform duration-700 hover:scale-110"
                  alt="Memory"
                />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-tighter text-center text-black font-bold">
                #{activeTrack} MEMORY
              </p>
            </motion.div>
          )}
        </AnimatePresence>
        {!activeTrack && (
          <p className="font-mono text-[10px] uppercase opacity-30 text-center px-4">
            Hover track to reveal
          </p>
        )}
      </div>
    </div>
  );
};

export default Tracklist;
