import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera } from 'lucide-react';

const FilmStrip = () => {
  const [isOpen, setIsOpen] = useState(false);

  const photos = [
    { url: "/images/photo-roll/track1.jpg", caption: "Track 1: Moments of silence" },
    { url: "/images/photo-roll/track2.jpg", caption: "Track 2: A sudden laugh" },
    { url: "/images/photo-roll/track3.jpg", caption: "Track 3: The world is loud, but we are quiet" },
    { url: "/images/photo-roll/track4.jpg", caption: "Track 4: The coffee was cold, but the talk was warm" },
    { url: "/images/photo-roll/track5.jpg", caption: "Track 5: Counting stars near the tower" },
    { url: "/images/photo-roll/track6.jpg", caption: "Track 6: Walking without a destination" },
    { url: "/images/photo-roll/track7.jpg", caption: "Track 7: A quiet song in the middle of noise" },
    { url: "/images/photo-roll/track8.jpg", caption: "Track 8: The way you look at the sky" },
  ];

  return (
    <div className="flex flex-col items-center my-20">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="relative z-20 p-6 bg-black text-white rounded-full zine-shadow hover:scale-105 transition-transform"
        whileTap={{ scale: 0.95 }}
      >
        <Camera size={32} />
      </motion.button>
      
      <p className="mt-4 font-mono text-xs uppercase opacity-50">Unroll the film / Buka Film</p>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 30, damping: 15 }}
            className="overflow-hidden mt-8 w-full max-w-md flex flex-col items-center"
          >
            <div className="w-[300px] bg-black p-4 flex flex-col gap-4 border-l-[10px] border-r-[10px] border-black/80">
              {photos.map((photo, index) => (
                <motion.div
                  key={index}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white p-2"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FilmStrip;
