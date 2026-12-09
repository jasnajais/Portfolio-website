import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function BreakSiteMode() {
  const [isBreaking, setIsBreaking] = useState(false);
  const [phase, setPhase] = useState('idle'); // idle, warning, breaking, destroyed, rebuilding, restored
  const [glitchText, setGlitchText] = useState('');
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [showButton, setShowButton] = useState(false);

  const glitchMessages = [
    'CRITICAL ERROR',
    'SYSTEM FAILURE',
    'MEMORY OVERFLOW',
    'FATAL EXCEPTION',
    'SEGFAULT',
    '0xDEADBEEF',
    'KERNEL PANIC',
    'BSOD INCOMING',
    'STACK OVERFLOW',
    'NULL POINTER',
  ];

  const startDestruction = useCallback(() => {
    if (isBreaking) return;
    setIsBreaking(true);
    setPhase('warning');
    setScore(0);
    setCombo(0);

    // Warning phase
    setTimeout(() => {
      setPhase('breaking');
      
      // Add glitch class to body
      document.body.classList.add('site-breaking');
      // Hide scrollbars during destruction
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      
      // Create crack overlay
      const crackOverlay = document.createElement('div');
      crackOverlay.id = 'crack-overlay';
      crackOverlay.className = 'fixed inset-0 z-[200] pointer-events-none';
      crackOverlay.innerHTML = `
        <svg width="100%" height="100%" class="opacity-80">
          <defs>
            <filter id="crack-filter">
              <feTurbulence baseFrequency="0.02" numOctaves="3" result="noise"/>
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="10"/>
            </filter>
          </defs>
          <line x1="30%" y1="0" x2="45%" y2="100%" stroke="#7fdbca" stroke-width="3" class="crack-line"/>
          <line x1="70%" y1="0" x2="55%" y2="100%" stroke="#7fdbca" stroke-width="2" class="crack-line"/>
          <line x1="0" y1="40%" x2="100%" y2="50%" stroke="#7fdbca" stroke-width="2" class="crack-line"/>
          <line x1="20%" y1="20%" x2="80%" y2="80%" stroke="#7fdbca" stroke-width="1" class="crack-line"/>
        </svg>
      `;
      document.body.appendChild(crackOverlay);

      // Glitch text cycle
      let glitchInterval = setInterval(() => {
        setGlitchText(glitchMessages[Math.floor(Math.random() * glitchMessages.length)]);
        setScore(prev => prev + 100);
        setCombo(prev => prev + 1);
      }, 200);

      // Destroyed phase
      setTimeout(() => {
        clearInterval(glitchInterval);
        setPhase('destroyed');
        document.body.classList.remove('site-breaking');
        document.body.classList.add('site-destroyed');
        // Keep scrollbars hidden during wasted screen
      }, 2500);

      // Rebuilding phase
      setTimeout(() => {
        setPhase('rebuilding');
        document.body.classList.remove('site-destroyed');
        document.body.classList.add('site-rebuilding');
        
        // Remove crack overlay
        const overlay = document.getElementById('crack-overlay');
        if (overlay) overlay.remove();
      }, 4500);

      // Restored phase
      setTimeout(() => {
        setPhase('restored');
        document.body.classList.remove('site-rebuilding');
        // Restore scrollbars now that animation is complete
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        
        setTimeout(() => {
          setPhase('idle');
          setIsBreaking(false);
          setGlitchText('');
        }, 2000);
      }, 6000);

    }, 1500);
  }, [isBreaking]);

  // Add global styles for the breaking effect
  useEffect(() => {
    const style = document.createElement('style');
    style.id = 'break-site-styles';
    style.textContent = `
      @keyframes glitch {
        0% { transform: translate(0); }
        20% { transform: translate(-3px, 3px); }
        40% { transform: translate(-3px, -3px); }
        60% { transform: translate(3px, 3px); }
        80% { transform: translate(3px, -3px); }
        100% { transform: translate(0); }
      }
      
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
        20%, 40%, 60%, 80% { transform: translateX(10px); }
      }
      
      @keyframes fall {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
      }
      
      @keyframes rebuild {
        0% { transform: translateY(-100vh) rotate(-360deg); opacity: 0; }
        100% { transform: translateY(0) rotate(0deg); opacity: 1; }
      }
      
      @keyframes chromatic {
        0% { text-shadow: -2px 0 #ff0000, 2px 0 #00ff00; }
        50% { text-shadow: 2px 0 #ff0000, -2px 0 #00ff00; }
        100% { text-shadow: -2px 0 #ff0000, 2px 0 #00ff00; }
      }
      
      @keyframes scanline {
        0% { transform: translateY(-100%); }
        100% { transform: translateY(100vh); }
      }
      
      .crack-line {
        stroke-dasharray: 1000;
        stroke-dashoffset: 1000;
        animation: crack-draw 0.5s ease-out forwards;
      }
      
      @keyframes crack-draw {
        to { stroke-dashoffset: 0; }
      }
      
      .site-breaking {
        animation: shake 0.1s infinite;
      }
      
      .site-breaking > *:not(#crack-overlay):not(.break-mode-ui) {
        animation: glitch 0.1s infinite;
      }
      
      .site-destroyed section,
      .site-destroyed nav,
      .site-destroyed header {
        animation: fall 1s ease-in forwards;
      }
      
      .site-destroyed section:nth-child(1) { animation-delay: 0s; }
      .site-destroyed section:nth-child(2) { animation-delay: 0.1s; }
      .site-destroyed section:nth-child(3) { animation-delay: 0.2s; }
      .site-destroyed section:nth-child(4) { animation-delay: 0.3s; }
      .site-destroyed section:nth-child(5) { animation-delay: 0.4s; }
      
      .site-rebuilding section,
      .site-rebuilding nav,
      .site-rebuilding header {
        animation: rebuild 0.8s ease-out forwards;
      }
      
      .site-rebuilding section:nth-child(5) { animation-delay: 0s; }
      .site-rebuilding section:nth-child(4) { animation-delay: 0.1s; }
      .site-rebuilding section:nth-child(3) { animation-delay: 0.2s; }
      .site-rebuilding section:nth-child(2) { animation-delay: 0.3s; }
      .site-rebuilding section:nth-child(1) { animation-delay: 0.4s; }
    `;
    document.head.appendChild(style);

    return () => {
      const styleEl = document.getElementById('break-site-styles');
      if (styleEl) styleEl.remove();
    };
  }, []);

  // Show button when user reaches bottom of page
  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      // Show when near bottom (90%+)
      if (scrollPercent > 90 && phase === 'idle') {
        setShowButton(true);
      } else if (scrollPercent < 80) {
        setShowButton(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [phase]);

  // Handle button click - scroll to top first, then start destruction
  const handleButtonClick = () => {
    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Wait for scroll to complete, then start destruction
    setTimeout(() => {
      startDestruction();
    }, 800);
  };

  return (
    <>
      {/* Fixed Bottom-Left "DO NOT TOUCH" Button */}
      <AnimatePresence>
        {showButton && phase === 'idle' && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleButtonClick}
            className="fixed bottom-4 left-4 z-40 font-mono text-[10px] text-night-owl-red/70 hover:text-night-owl-bg hover:bg-night-owl-red border border-night-owl-red/30 hover:border-night-owl-red bg-night-owl-bg-darker/50 px-2 py-1.5 transition-all group backdrop-blur-sm"
          >
            <span className="flex items-center gap-1.5">
              <span className="text-night-owl-yellow/70 group-hover:text-night-owl-bg">⚠</span>
              <span>do not touch</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Warning Phase Overlay */}
      <AnimatePresence>
        {phase === 'warning' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-black/90 break-mode-ui"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [1, 0.8, 1]
              }}
              transition={{ duration: 0.3, repeat: Infinity }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 0.2, repeat: Infinity }}
                className="font-pixel text-4xl md:text-6xl text-night-owl-red mb-4"
              >
                ⚠️ WARNING ⚠️
              </motion.div>
              <p className="font-mono text-night-owl-yellow text-lg">
                INITIATING DESTRUCTION SEQUENCE...
              </p>
              <motion.div
                className="mt-4 flex justify-center gap-2"
                animate={{ opacity: [0, 1] }}
                transition={{ duration: 0.3, repeat: Infinity }}
              >
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-4 h-4 bg-night-owl-red"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 0.5, delay: i * 0.1, repeat: Infinity }}
                  />
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Breaking Phase - Glitch Overlay */}
      <AnimatePresence>
        {phase === 'breaking' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[250] pointer-events-none break-mode-ui"
          >
            {/* Scanline effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-transparent via-night-owl-cyan/10 to-transparent h-20"
              animate={{ y: ['-100%', '100vh'] }}
              transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
            />
            
            {/* Glitch text */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              animate={{ 
                x: ['-50%', '-48%', '-52%', '-50%'],
                y: ['-50%', '-52%', '-48%', '-50%']
              }}
              transition={{ duration: 0.1, repeat: Infinity }}
            >
              <div 
                className="font-pixel text-2xl md:text-4xl text-night-owl-red"
                style={{ 
                  textShadow: '-2px 0 #00ffff, 2px 0 #ff0000',
                  animation: 'chromatic 0.1s infinite'
                }}
              >
                {glitchText}
              </div>
            </motion.div>

            {/* Score display */}
            <div className="absolute top-10 right-10 text-right">
              <div className="font-pixel text-xl text-night-owl-cyan">
                SCORE: {score.toLocaleString()}
              </div>
              <div className="font-pixel text-sm text-night-owl-yellow">
                COMBO x{combo}
              </div>
            </div>

            {/* Random glitch blocks */}
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute bg-night-owl-cyan/30"
                style={{
                  width: Math.random() * 200 + 50,
                  height: Math.random() * 20 + 5,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scaleX: [1, 1.5, 0],
                }}
                transition={{
                  duration: 0.2,
                  repeat: Infinity,
                  delay: Math.random() * 0.5,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Destroyed Phase */}
      <AnimatePresence>
        {phase === 'destroyed' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-black break-mode-ui"
          >
            <div className="text-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="font-pixel text-4xl md:text-6xl text-night-owl-red mb-4"
              >
                💀 WASTED 💀
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="font-mono text-night-owl-text"
              >
                You broke it. Happy now?
              </motion.p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-6 font-pixel text-2xl text-night-owl-yellow"
              >
                FINAL SCORE: {score.toLocaleString()}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rebuilding Phase */}
      <AnimatePresence>
        {phase === 'rebuilding' && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 break-mode-ui"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="font-pixel text-4xl text-night-owl-cyan mb-4"
              >
                ⚙️
              </motion.div>
              <p className="font-pixel text-xl text-night-owl-cyan">
                REBUILDING...
              </p>
              <div className="mt-4 w-48 h-2 bg-night-owl-bg-darker border border-night-owl-cyan/50 mx-auto overflow-hidden">
                <motion.div
                  className="h-full bg-night-owl-cyan"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.5 }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Restored Phase */}
      <AnimatePresence>
        {phase === 'restored' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center pointer-events-none break-mode-ui bg-black/70"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="font-pixel text-4xl md:text-6xl text-night-owl-green mb-2">
                ✓ RESTORED
              </div>
              <p className="font-mono text-night-owl-comment">
                Git revert --hard HEAD
              </p>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-4 font-pixel text-sm text-night-owl-yellow"
              >
                Achievement Unlocked: CHAOS AGENT
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
