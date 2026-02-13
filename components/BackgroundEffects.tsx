import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FloatingHeart: React.FC<{ delay: number }> = ({ delay }) => {
  const randomX = Math.random() * 100;
  const size = 10 + Math.random() * 20;
  
  return (
    <motion.div
      initial={{ y: '110vh', x: `${randomX}vw`, opacity: 0 }}
      animate={{ y: '-10vh', opacity: [0, 0.8, 0] }}
      transition={{ 
        duration: 5 + Math.random() * 5, 
        repeat: Infinity, 
        delay: delay,
        ease: "linear"
      }}
      className="absolute text-pink-400 pointer-events-none z-0"
      style={{ fontSize: size }}
    >
      ❤️
    </motion.div>
  );
};

const Sparkle: React.FC<{ delay: number }> = ({ delay }) => {
  const randomX = Math.random() * 100;
  const randomY = Math.random() * 100;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
      transition={{ 
        duration: 2, 
        repeat: Infinity, 
        delay: delay,
        repeatDelay: Math.random() * 5
      }}
      className="absolute w-1 h-1 bg-white rounded-full pointer-events-none z-0 shadow-[0_0_8px_2px_rgba(255,255,255,0.8)]"
      style={{ left: `${randomX}%`, top: `${randomY}%` }}
    />
  );
};

export const BackgroundEffects: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 15 }).map((_, i) => (
        <FloatingHeart key={`heart-${i}`} delay={i * 0.5} />
      ))}
      {Array.from({ length: 20 }).map((_, i) => (
        <Sparkle key={`sparkle-${i}`} delay={Math.random() * 5} />
      ))}
    </div>
  );
};