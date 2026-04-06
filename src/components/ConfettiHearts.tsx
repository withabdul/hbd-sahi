import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

const ConfettiHearts = () => {
  const heartShapeRef = useRef<any>(null);

  const getHeartShape = () => {
    if (!heartShapeRef.current && typeof window !== 'undefined') {
      heartShapeRef.current = confetti.shapeFromPath({
        path: 'M167 430.701c-0.135-0.115-0.269-0.23-0.405-0.347c-12.529-10.82-26.37-22.758-39.712-34.269c-21.32-18.394-42.336-36.536-58.423-52.296C32.023 311.235 0 262.64 0 200.046c0-43.514 15.599-84.004 43.924-114.009C72.238 56.03 110.51 40 152 40c41.489 0 79.762 16.03 108.076 46.037C288.391 116.037 304 156.532 304 200.046c0 62.594-32.024 111.189-68.46 144.043c-16.086 15.76-37.103 33.902-58.422 52.296c-13.342 11.511-27.183 23.449-39.712 34.269C167.269 430.471 167.135 430.586 167 430.701z',
        matrix: [0.03333333333333333, 0, 0, 0.03333333333333333, -5, -5]
      });
    }
    return heartShapeRef.current;
  };

  const fireFullHearts = () => {
    const shape = getHeartShape();
    if (!shape) return;

    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { 
      startVelocity: 30, 
      spread: 360, 
      ticks: 60, 
      zIndex: 0, 
      shapes: [shape], 
      colors: ['#ff0000', '#ff69b4', '#ff1493'] 
    };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.folded-card-container') || target.closest('.footer-confetti-trigger')) {
        return; 
      }

      const shape = getHeartShape();
      if (!shape) return;

      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;

      confetti({
        particleCount: 15,
        spread: 70,
        origin: { x, y },
        shapes: [shape],
        colors: ['#ff0000', '#ff69b4', '#ff1493', '#db7093'],
        ticks: 200,
        gravity: 1.2,
        scalar: 1.2,
      });
    };

    const handleCustomTrigger = () => {
      fireFullHearts();
    };

    window.addEventListener('mousedown', handleGlobalClick);
    window.addEventListener('trigger-full-confetti', handleCustomTrigger);
    
    return () => {
      window.removeEventListener('mousedown', handleGlobalClick);
      window.removeEventListener('trigger-full-confetti', handleCustomTrigger);
    };
  }, []);

  return null;
};

export default ConfettiHearts;
