import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from './audioContext';

const FoldedCard = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { playAudio } = useAudio();

  const handleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      playAudio();
    }
  };

  return (
    <div className="relative flex items-center justify-center h-[500px] w-full perspective-1000 folded-card-container">
      <motion.div
        className="relative w-80 h-[450px] cursor-pointer preserve-3d"
        onClick={handleOpen}
        animate={{ rotateY: isOpen ? -160 : 0 }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        style={{ transformOrigin: "left center" }}
      >
        {/* Front Side of the Folding Part */}
        <div className="absolute inset-0 z-10 w-full h-full p-8 border border-black bg-bg-canvas backface-hidden zine-shadow flex flex-col justify-between">
          <div>
            <h2 className="text-4xl font-sans font-black leading-none uppercase">for</h2>
            <p className="mt-2 text-xl font-sans font-black uppercase opacity-50">Sahidah Amalia</p>
          </div>
          <div className="space-y-4">
            <div className="h-px bg-black opacity-20 w-full"></div>
            <p className="font-mono text-sm uppercase tracking-tighter italic">
              Click to Open / Buka Disini
            </p>
          </div>
        </div>

        {/* Back Side of the Folding Part (Visible when open) */}
        <div 
          className="absolute inset-0 w-full h-full p-8 border border-black bg-white flex flex-col items-center justify-center text-center"
          style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
        >
          <div className="w-12 h-12 border-2 border-black/10 rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-black/5 rounded-full"></div>
          </div>
          <p className="mt-4 font-mono text-[10px] uppercase opacity-20">happy birthday</p>
        </div>
      </motion.div>

      {/* Inside Content (Visible when front is folded) */}
      <div className="absolute w-80 h-[450px] p-8 border border-black bg-white zine-shadow -z-10 flex flex-col justify-between overflow-y-auto">
        <div className="font-mono text-[11px] leading-relaxed space-y-4">
          <p className="font-bold">happy 22nd birthday, sayang!</p>
          <p>
            "Cerita kita tak jauh berbeda<br/>
            Got beat down by the world<br/>
            Sometimes I wanna fold<br/>
            Namun suratmu 'kan kuceritakan ke anak-anakku nanti<br/>
            Bahwa aku pernah dicintai"
          </p>
          <p className="italic opacity-80">
            semoga di usia ini kamu selalu diberikan kesehatan, rezeki yang berkah, dan jalan yang dimudahkan dalam segala hal.
          </p>
          <p>
            i’m so incredibly proud of you. i’m truly sorry for all my faults and for everything that happened before... i hope we can still continue our relationship and grow better together. 
          </p>
          <p>
            i’m so glad to know you, i cherish every single moment we’ve shared. 
            <br/><br/>
            fully as i am, with everything you are.
          </p>
        </div>
        <div className="text-right flex items-center justify-end gap-2 mt-4">
          <p className="font-mono text-[8px] uppercase opacity-10 tracking-[0.3em]">doves</p>
          <p className="font-sans font-black uppercase text-xs opacity-50 italic">be loved, SA</p>
        </div>
      </div>
    </div>
  );
};

export default FoldedCard;
