import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const lyrics = [
  "Wajahmu kuingat selalu",
  "Lupakan hal-hal yang menggangguku",
  "Karena hari ini mata kita beradu",
  "Kita saling bantu melepas perasaan",
  "Tinggi ke angkasa menantang dunia",
  "Merayakan muda 'tuk satu jam saja",
  "with everything you are",
  "fully as I am",
];

const CursorTrail = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [trails, setTrails] = useState<{ id: number, x: number, y: number, text: string }[]>([]);
  const [lyricIndex, setLyricIndex] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      
      if (Math.random() > 0.92) { // Only spawn sometimes
        const newTrail = {
          id: Date.now(),
          x: e.clientX,
          y: e.clientY,
          text: lyrics[lyricIndex % lyrics.length]
        };
        setTrails(prev => [...prev.slice(-10), newTrail]);
        setLyricIndex(prev => prev + 1);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [lyricIndex]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden">
      <AnimatePresence>
        {trails.map((trail) => (
          <motion.div
            key={trail.id}
            initial={{ opacity: 0.8, scale: 0.5, y: 0 }}
            animate={{ opacity: 0, scale: 1.2, y: -50 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
            style={{
              position: 'absolute',
              left: trail.x,
              top: trail.y,
            }}
            className="font-mono text-[10px] uppercase text-black/40 whitespace-nowrap"
          >
            {trail.text}
          </motion.div>
        ))}
      </AnimatePresence>
      
      {/* Actual Cursor Dot */}
      <motion.div
        className="fixed w-3 h-3 bg-black rounded-full mix-blend-difference"
        animate={{ x: mousePos.x - 6, y: mousePos.y - 6 }}
        transition={{ type: "spring", damping: 20, stiffness: 250, mass: 0.5 }}
      />
    </div>
  );
};

export default CursorTrail;
