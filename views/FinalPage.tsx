import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { soundManager } from '../utils/sound';

interface FinalPageProps {
  name?: string;
}

export const FinalPage: React.FC<FinalPageProps> = ({ name = "My Love" }) => {
  useEffect(() => {
    // Shift music volume down slightly or change track if we had multiple
    soundManager.play('heartbeatSound', true, 0.6);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center relative overflow-hidden bg-black">
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none z-10" />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="z-20 max-w-lg"
      >
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.5 }}
          className="text-4xl md:text-6xl font-bold mb-8 text-rose-500 drop-shadow-[0_0_15px_rgba(225,29,72,0.5)]"
        >
          Years later...
        </motion.h1>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 2, duration: 1.5 }}
          className="text-2xl md:text-4xl text-white font-light mb-2"
        >
          And I still choose you mooki.
        </motion.p>

        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 4, duration: 2 }}
           className="mt-12 space-y-4 text-gray-300 font-script text-2xl md:text-3xl"
        >
            <p>Not just for today.</p>
            <p>Not just for Valentine’s.</p>
            <p className="text-white drop-shadow-md">For everything.</p>
        </motion.div>

        <motion.div
           initial={{ scale: 0, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           transition={{ delay: 7, type: 'spring', stiffness: 100 }}
           className="mt-20 pt-8 border-t border-white/10"
        >
            <p className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-400 to-pink-300 animate-pulse">
                Happy Valentine's Vini ❤️
            </p>
        </motion.div>
      </motion.div>
    </div>
  );
};