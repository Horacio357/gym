import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swords } from 'lucide-react';

const playSwordSound = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    // 1. Whoosh sound (white noise sweep)
    const bufferSize = ctx.sampleRate * 0.3; // 0.3 seconds
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(150, ctx.currentTime);
    noiseFilter.frequency.exponentialRampToValueAtTime(1500, ctx.currentTime + 0.15);
    noiseFilter.Q.value = 5;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0, ctx.currentTime);
    noiseGain.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 0.05);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(ctx.currentTime);

    // 2. Metallic clash (synthesized metallic impact)
    const frequencies = [850, 1075, 2200, 3100, 4400];
    const clashTime = ctx.currentTime + 0.15; // aligns with the whoosh peak

    frequencies.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, clashTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.92, clashTime + 0.4);

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.setValueAtTime(index === 0 ? 0.35 : 0.18, clashTime);
      gain.gain.exponentialRampToValueAtTime(0.001, clashTime + 1.0 + (index * 0.1));

      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(ctx.currentTime);
      osc.stop(clashTime + 1.8);
    });

  } catch (err) {
    console.warn("Audio Context blocked or not supported", err);
  }
};

export default function ChallengeMatchAnimation({ onComplete, themeColor1 = '#ef4444', themeColor2 = '#f97316' }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Stage 1: Warning (0-1s)
    // Stage 2: NEW CHALLENGE text (1-3.5s)
    
    const timer1 = setTimeout(() => {
      setStage(1);
      playSwordSound(); // Play dynamic synthesized clash!
    }, 1000);
    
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
          {/* Warning Strobes - Optimized infinite animation */}
          <motion.div 
            animate={{ opacity: [0, 0.4, 0] }}
            transition={{ repeat: Infinity, duration: 0.6, ease: "linear" }}
            className="absolute inset-0 mix-blend-overlay"
            style={{ backgroundColor: themeColor1 }}
          />

          {stage === 0 && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="font-black text-[9vw] sm:text-6xl md:text-8xl tracking-[0.15em] sm:tracking-[0.2em] italic text-center px-4"
              style={{ color: themeColor1, textShadow: `0 0 20px ${themeColor1}80` }}
            >
              WARNING
            </motion.div>
          )}

          {stage === 1 && (
            <div className="relative flex items-center justify-center w-full px-4">
              {/* Background text sliding - Adjusted slide range to prevent overflow */}
              <motion.div
                initial={{ x: '-40%' }}
                animate={{ x: '40%' }}
                transition={{ duration: 2.2, ease: "linear" }}
                className="absolute text-zinc-900 text-[6rem] sm:text-[10rem] md:text-[15rem] font-black whitespace-nowrap opacity-30 z-0 pointer-events-none select-none"
              >
                VS VS VS VS VS
              </motion.div>

              <motion.div
                initial={{ scale: 1.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
                className="z-10 flex flex-col items-center"
              >
                <div className="flex items-center justify-center gap-4 mb-3 sm:mb-4" style={{ color: themeColor2 }}>
                  <Swords className="w-12 h-12 sm:w-16 h-16 animate-pulse" />
                </div>
                <h1 
                  className="text-transparent bg-clip-text text-[11vw] sm:text-7xl md:text-9xl font-black italic text-center leading-none"
                  style={{ 
                    backgroundImage: `linear-gradient(to bottom right, ${themeColor1}, ${themeColor2})`,
                    textShadow: `0 2px 15px rgba(0,0,0,0.8)`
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

