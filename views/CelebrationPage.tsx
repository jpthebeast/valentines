import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface CelebrationPageProps {
  onComplete: () => void;
}

export const CelebrationPage: React.FC<CelebrationPageProps> = ({ onComplete }) => {
  
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 4000); // 4 seconds duration
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 z-10 relative overflow-hidden">
      
      {/* Background glow pulse */}
      <motion.div 
        animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute inset-0 bg-gradient-to-tr from-purple-900/40 via-rose-900/40 to-transparent z-0"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: 'spring' }}
        className="z-10 bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-2xl border border-white/20 max-w-md"
      >
        <div className="text-6xl mb-6">💑</div>
        <h2 className="text-3xl md:text-5xl font-bold text-white drop-shadow-md">
          I knew it mooki!
        </h2>
        <p className="mt-4 text-xl text-pink-200 font-script text-3xl">
          Our story just keeps getting better...
        </p>
      </motion.div>

    </div>
  );
};