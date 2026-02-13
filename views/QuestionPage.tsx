import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundManager } from '../utils/sound';
import { AUDIO_URLS } from '../constants';
import confetti from 'canvas-confetti';

interface QuestionPageProps {
  onYes: () => void;
}

export const QuestionPage: React.FC<QuestionPageProps> = ({ onYes }) => {
  const [noBtnPos, setNoBtnPos] = useState({ x: 0, y: 0 });
  const [isAudioStarted, setIsAudioStarted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const startExperience = () => {
    if (!isAudioStarted) {
      soundManager.setMute(false);
      soundManager.play('backgroundMusic', true, 0.4);
      setIsAudioStarted(true);
    }
  };

  const handleNoInteraction = () => {
    startExperience();
    soundManager.play('whooshSound', false, 0.5);
    
    // Calculate safe bounds within the viewport
    const x = (Math.random() - 0.5) * 250; // Move up to 125px left or right
    const y = (Math.random() - 0.5) * 300; // Move up to 150px up or down
    
    setNoBtnPos({ x, y });
  };

  const handleYesClick = () => {
    startExperience();
    soundManager.play('popSound');
    soundManager.play('fireworkSound');
    
    // Confetti explosion
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff0000', '#ffa500']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff0000', '#ffa500']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    onYes();
  };

  return (
    <div 
      className="relative flex flex-col items-center justify-center min-h-screen p-6 text-center z-10"
      ref={containerRef}
      onClick={() => !isAudioStarted && startExperience()}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="mb-12"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg text-rose-100">
          After all these years...
        </h1>
        <p className="text-2xl md:text-4xl font-script text-pink-300">
          will you still be my forever Valentine?
        </p>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-6 items-center w-full max-w-sm relative h-40 md:h-20 justify-center">
        {/* YES BUTTON */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleYesClick}
          className="bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold py-4 px-12 rounded-full shadow-[0_0_20px_rgba(244,63,94,0.6)] text-xl z-20 hover:shadow-[0_0_30px_rgba(244,63,94,0.8)] transition-all"
        >
          YES ❤️
        </motion.button>

        {/* NO BUTTON */}
        <motion.button
          animate={{ x: noBtnPos.x, y: noBtnPos.y }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          onMouseEnter={handleNoInteraction}
          onTouchStart={(e) => {
            // Prevent default to stop scrolling/clicking immediately
            // e.preventDefault(); // Commented out to allow scroll if needed elsewhere, but usually good for game-like interactions
            handleNoInteraction();
          }}
          className="bg-gray-800/50 backdrop-blur-sm text-gray-400 font-semibold py-4 px-12 rounded-full border border-gray-600/50 text-xl absolute md:relative pointer-events-auto"
          style={{
            // Ensure it doesn't overlap the YES button initially by placing it distinctly in CSS if relative
             position: 'absolute',
             top: '50%', 
             marginTop: '4rem' // Mobile layout: below Yes
          }}
        >
          NO
        </motion.button>
      </div>

      {!isAudioStarted && (
        <div className="absolute bottom-10 text-gray-500 text-sm animate-pulse">
          Tap anywhere to enable sound
        </div>
      )}
    </div>
  );
};