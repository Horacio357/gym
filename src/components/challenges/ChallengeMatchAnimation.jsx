import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swords } from 'lucide-react';

export default function ChallengeMatchAnimation({ onComplete, themeColor1 = '#ef4444', themeColor2 = '#f97316' }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Stage 1: Warning (0-1s)
    // Stage 2: NEW CHALLENGE text (1-3s)
    // Stage 3: Complete / fade out
    
    const timer1 = setTimeout(() => setStage(1), 1000);
    const timer2 = setTimeout(() => {
      setStage(2);
      if (onComplete) onComplete();
    }, 3500);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {stage < 2 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden"
        >
          {/* Warning Strobes */}
          <motion.div 
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{ repeat: Infinity, duration: 0.5 }}
            className="absolute inset-0 mix-blend-overlay"
            style={{ backgroundColor: themeColor1 }}
          />

          {stage === 0 && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="font-black text-6xl md:text-8xl tracking-[0.2em] italic text-center"
              style={{ color: themeColor1 }}
            >
              WARNING
            </motion.div>
          )}

          {stage === 1 && (
            <div className="relative flex items-center justify-center">
              {/* Background text sliding */}
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 2, ease: "linear" }}
                className="absolute text-zinc-900 text-[15rem] font-black whitespace-nowrap opacity-50 z-0"
              >
                VS VS VS VS VS VS
              </motion.div>

              <motion.div
                initial={{ scale: 3, opacity: 0, rotate: -10 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
                className="z-10 flex flex-col items-center"
              >
                <div className="flex items-center justify-center gap-4 mb-4" style={{ color: themeColor2 }}>
                  <Swords className="w-16 h-16 animate-pulse" />
                </div>
                <h1 
                  className="text-transparent bg-clip-text text-7xl md:text-9xl font-black italic text-center"
                  style={{ 
                    backgroundImage: `linear-gradient(to bottom right, ${themeColor1}, ${themeColor2})`,
                    filter: `drop-shadow(0 0 30px ${themeColor1}80)`
                  }}
                >
                  NEW<br />CHALLENGE
                </h1>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
