import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundManager } from '../utils/sound';
import { Mail } from 'lucide-react';

interface LetterPageProps {
  onComplete: () => void;
}

export const LetterPage: React.FC<LetterPageProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'popup' | 'opening' | 'reading' | 'transitioning'>('popup');
  const [textIndex, setTextIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // PERSONALIZATION
  const herName = "Vini";

  const letterLines = [
    `Hey ${herName},`,
    "There are 8 billion people on this planet.",
    "And somehow...",
    "you found me.",
    "Or maybe I found you.",
    "Either way,",
    "that feels suspiciously perfect.",
    "I don’t think this was random.",
    "I think the universe lowkey rigged this.",
    "And I’m really glad it did."
  ];

  // Auto-advance text when in reading mode
  useEffect(() => {
    if (stage === 'reading' && textIndex < letterLines.length) {
      const timeout = setTimeout(() => {
        setTextIndex(prev => prev + 1);
      }, 2000); // Slower reading pace for better emotion
      return () => clearTimeout(timeout);
    }
  }, [stage, textIndex]);

  // Scroll effect when text updates
  useEffect(() => {
    if (scrollContainerRef.current) {
      // Smooth scroll to the bottom of the container to show new text
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [textIndex, stage]);

  const handleOpenLetter = () => {
    soundManager.play('paperSound');
    setStage('opening');
    
    // Allow animation to play before showing text
    setTimeout(() => {
      setStage('reading');
    }, 1500);
  };

  const handleTurnPage = () => {
    setStage('transitioning');
    soundManager.play('heartbeatSound', false, 0.5); // Soft flourish
    
    // Wait for fade out and heartbeat
    setTimeout(() => {
      onComplete();
    }, 2500);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      
      {/* Background: Dark theme to match app consistency */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-900 to-black z-0"
      />

      {/* Vignette effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none z-0" />

      {/* Floating Gentle Particles (Dark mode optimized) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: '110vh', x: Math.random() * 100 + 'vw', opacity: 0 }}
            animate={{ 
              y: '-10vh', 
              opacity: [0, 0.3, 0],
              x: (Math.random() - 0.5) * 20 + 'vw'
            }}
            transition={{ 
              duration: 10 + Math.random() * 10, 
              repeat: Infinity, 
              delay: Math.random() * 5,
              ease: "linear"
            }}
            className="absolute text-rose-500/30 text-2xl blur-[1px]"
          >
            ❤️
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        
        {/* SECTION 1: MYSTERIOUS POPUP (Dark Theme) */}
        {stage === 'popup' && (
          <motion.div
            key="popup"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.1, opacity: 0 }}
            className="z-10 bg-gray-800/90 backdrop-blur-md p-8 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] max-w-xs md:max-w-md text-center border border-white/10"
          >
            <div className="mb-6 flex justify-center">
              <span className="bg-rose-500/20 text-rose-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-rose-500/20">
                Confidential
              </span>
            </div>
            
            <h3 className="text-white font-semibold mb-3 text-xl">For My Favorite Person</h3>
            <p className="text-gray-300 mb-8 font-light leading-relaxed">
              I wrote something for you...<br/>
              Click to open this little letter.
            </p>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(244, 63, 94, 0.6)" }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOpenLetter}
              className="bg-rose-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg flex items-center justify-center gap-2 mx-auto hover:bg-rose-500 transition-colors"
            >
              <Mail size={18} />
              Open It
            </motion.button>
          </motion.div>
        )}

        {/* SECTION 2: LETTER ANIMATION & READING */}
        {(stage === 'opening' || stage === 'reading') && (
          <motion.div
            key="letter"
            className="z-10 relative w-full max-w-lg px-4 flex items-center justify-center h-screen"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 1, type: "spring", bounce: 0.3 }}
              // FIXED HEIGHT: Ensures the card doesn't jump, and scroll behavior works as content is added
              className="bg-[#fffdf7] text-gray-800 rounded-sm shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col h-[60vh] md:h-[70vh] w-full"
              style={{ 
                // Paper texture subtle pattern
                backgroundImage: 'linear-gradient(#e5e5e5 1px, transparent 1px)',
                backgroundSize: '100% 2.5rem'
              }}
            >
              {/* Paper Texture Overlay (Vintage feel) */}
              <div className="absolute inset-0 bg-amber-500/5 pointer-events-none mix-blend-multiply z-0" />
              
              {/* Content Container - Scrollable part */}
              <div 
                ref={scrollContainerRef}
                className="flex-1 overflow-y-auto p-8 md:p-10 z-10 space-y-8 no-scrollbar scroll-smooth"
              >
                 <div className="flex flex-col items-center w-full space-y-6 text-center pb-4">
                  {letterLines.map((line, i) => (
                    // Conditionally render lines so scrollHeight is accurate to visible content
                    i <= textIndex && (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className={`font-script text-2xl md:text-3xl text-gray-800 leading-loose ${i === letterLines.length - 1 ? 'font-bold text-rose-600 mt-4 scale-110' : ''}`}
                      >
                        {line}
                      </motion.p>
                    )
                  ))}
                </div>
              </div>

              {/* Footer - Pinned Button */}
              <motion.div 
                className="p-4 bg-[#fffdf7] border-t border-gray-100 z-20 flex justify-center shrink-0 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                    opacity: textIndex >= letterLines.length ? 1 : 0,
                    y: textIndex >= letterLines.length ? 0 : 20
                }}
                transition={{ duration: 0.5 }}
              >
                 <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleTurnPage}
                    disabled={textIndex < letterLines.length}
                    className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-2 rounded-full font-script text-xl flex items-center gap-2 shadow-md transition-colors disabled:opacity-0 disabled:pointer-events-none"
                  >
                    Turn The Page ❤️
                  </motion.button>
              </motion.div>

            </motion.div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* SECTION 3: TRANSITION OVERLAY (Fade to Black/Dark) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: stage === 'transitioning' ? 1 : 0 }}
        className="fixed inset-0 bg-black z-50 pointer-events-none"
        transition={{ duration: 1.5 }}
      />

    </div>
  );
};