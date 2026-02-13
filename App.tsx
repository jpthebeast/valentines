import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { soundManager } from './utils/sound';
import { AUDIO_URLS } from './constants';
import { AppStage } from './types';
import { QuestionPage } from './views/QuestionPage';
import { CelebrationPage } from './views/CelebrationPage';
import { LetterPage } from './views/LetterPage';
import { FinalPage } from './views/FinalPage';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Volume2, VolumeX } from 'lucide-react';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>(AppStage.QUESTION);
  const [isMuted, setIsMuted] = useState(true);

  // Preload audio assets
  useEffect(() => {
    soundManager.preload(AUDIO_URLS as unknown as Record<string, string>);
  }, []);

  const nextStage = () => {
    setStage((prev) => Math.min(prev + 1, AppStage.FINAL));
  };

  const toggleMute = () => {
    const newState = !isMuted;
    setIsMuted(newState);
    soundManager.setMute(newState);
    
    // If unmuting and we are past the first interaction, ensure bg music is playing
    if (!newState && stage > AppStage.QUESTION) {
         soundManager.play('backgroundMusic', true, 0.4);
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-gray-900 to-black text-white overflow-hidden selection:bg-rose-500 selection:text-white">
      
      {/* Persistent Background Effects (Hidden on Letter page for custom atmosphere) */}
      {stage !== AppStage.LETTER && <BackgroundEffects />}

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        {stage === AppStage.QUESTION && (
          <motion.div 
            key="question"
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-0"
          >
            <QuestionPage onYes={nextStage} />
          </motion.div>
        )}

        {stage === AppStage.CELEBRATION && (
          <motion.div 
            key="celebration"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            <CelebrationPage onComplete={nextStage} />
          </motion.div>
        )}

        {stage === AppStage.LETTER && (
          <motion.div 
            key="letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0"
          >
            <LetterPage onComplete={nextStage} />
          </motion.div>
        )}

        {stage === AppStage.FINAL && (
          <motion.div 
            key="final"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0"
          >
            <FinalPage name="My Love" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Mute Toggle (Hidden on first page to allow immersive start) */}
      {stage !== AppStage.QUESTION && (
        <button 
          onClick={toggleMute}
          className={`fixed top-4 left-4 z-50 p-2 backdrop-blur-md rounded-full hover:bg-white/20 transition-all ${stage === AppStage.LETTER ? 'bg-rose-500/10 text-rose-500' : 'bg-white/10 text-white'}`}
        >
          {isMuted ? <VolumeX size={20} className="opacity-70" /> : <Volume2 size={20} />}
        </button>
      )}

      {/* Attribution/Footer tiny text */}
      <div className={`fixed bottom-2 right-2 text-[10px] pointer-events-none ${stage === AppStage.LETTER ? 'text-rose-900/20' : 'text-white/10'}`}>
        Forever Valentine
      </div>
    </div>
  );
};

export default App;