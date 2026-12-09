import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { SkillsSection } from './components/SkillsSection';
import { Contact } from './components/Contact';
import { HackerTerminal } from './components/HackerTerminal';
import { CustomCursor } from './components/CustomCursor';
import { BreakSiteMode } from './components/BreakSiteMode';

// Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A
const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [konamiIndex, setKonamiIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showTerminalHint, setShowTerminalHint] = useState(false);
  const [terminalHintDismissed, setTerminalHintDismissed] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    // Simulate loading
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setLoading(false);
            // Scroll to top when loading finishes
            window.scrollTo(0, 0);
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  // Close menu on scroll and track if at bottom
  useEffect(() => {
    const handleScroll = () => {
      setMenuOpen(false);
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      setAtBottom(scrollPercent > 90);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show terminal hint after scrolling past 40% of page
  useEffect(() => {
    if (loading || terminalHintDismissed) return;
    
    const handleScrollHint = () => {
      const scrollY = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollY / documentHeight) * 100;
      
      if (scrollPercent > 40 && !showTerminalHint && !terminalHintDismissed) {
        setShowTerminalHint(true);
        // Auto-hide after 6 seconds
        setTimeout(() => {
          setShowTerminalHint(false);
          setTerminalHintDismissed(true);
        }, 6000);
      }
    };
    
    window.addEventListener('scroll', handleScrollHint);
    return () => window.removeEventListener('scroll', handleScrollHint);
  }, [loading, showTerminalHint, terminalHintDismissed]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [menuOpen]);

  // Konami Code Easter Egg Listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === KONAMI_CODE[konamiIndex]) {
        const newIndex = konamiIndex + 1;
        setKonamiIndex(newIndex);
        
        // Show hint after first few correct keys
        if (newIndex >= 3 && newIndex < KONAMI_CODE.length) {
          setShowHint(true);
        }
        
        // Complete sequence
        if (newIndex === KONAMI_CODE.length) {
          setTerminalOpen(true);
          setKonamiIndex(0);
          setShowHint(false);
        }
      } else {
        setKonamiIndex(0);
        setShowHint(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiIndex]);

  const navItems = ['home', 'services', 'projects', 'skills', 'contact'];

  const handleNavClick = (section) => {
    setMenuOpen(false);
    if (section === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.3, y: -100 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-night-owl-bg flex items-center justify-center overflow-hidden origin-top"
          >
            {/* CRT Scanlines overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-20 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.4)_2px,rgba(0,0,0,0.4)_4px)]" />
            
            {/* Retro grid background */}
            <motion.div 
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(127, 219, 202, 0.03) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(127, 219, 202, 0.03) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px'
              }}
              animate={{ 
                backgroundPosition: ['0px 0px', '50px 50px'],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />

            <div className="text-center space-y-8 px-4 relative z-10">
              {/* Retro Computer Frame */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0, rotateX: 20 }}
                animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                transition={{ duration: 0.6, ease: "backOut" }}
                className="brutal-border bg-night-owl-bg-darker p-6 md:p-8 relative"
              >
                {/* Screen bezel effect */}
                <div className="absolute inset-2 border border-night-owl-cyan/20" />
                
                {/* Main Loading Text with zoom pulse */}
                <motion.div
                  animate={{ 
                    scale: [1, 1.05, 1, 0.98, 1],
                    opacity: [1, 0.9, 1, 0.95, 1]
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="text-3xl md:text-5xl font-pixel text-night-owl-cyan retro-text mb-6"
                >
                  LOADING
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                  >
                    _
                  </motion.span>
                </motion.div>

                {/* Animated dots */}
                <div className="flex justify-center gap-2 mb-6">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-3 h-3 bg-night-owl-cyan"
                      animate={{ 
                        scale: [1, 1.5, 1],
                        opacity: [0.4, 1, 0.4]
                      }}
                      transition={{ 
                        duration: 0.8, 
                        repeat: Infinity, 
                        delay: i * 0.2,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>

                {/* Loading bar */}
                <div className="w-56 md:w-72 mx-auto">
                  <div className="h-5 bg-night-owl-bg brutal-border overflow-hidden relative">
                    {/* Progress fill */}
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ ease: "linear" }}
                      className="h-full bg-night-owl-cyan relative"
                    >
                      {/* Pixelated stripes */}
                      <div className="absolute inset-0"
                        style={{
                          backgroundImage: `repeating-linear-gradient(
                            -45deg,
                            transparent,
                            transparent 4px,
                            rgba(0,0,0,0.2) 4px,
                            rgba(0,0,0,0.2) 8px
                          )`
                        }}
                      />
                    </motion.div>
                    {/* Moving highlight */}
                    <motion.div
                      className="absolute top-0 h-full w-8 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{ x: [-32, 320] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    />
                  </div>
                  
                  {/* Progress percentage with retro brackets */}
                  <motion.div 
                    className="font-pixel text-xs text-night-owl-cyan mt-3 flex justify-between items-center"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <span className="text-night-owl-text-muted">[</span>
                    <span>{String(progress).padStart(3, '0')}%</span>
                    <span className="text-night-owl-text-muted">]</span>
                  </motion.div>
                </div>
              </motion.div>

              {/* Status messages with typewriter effect */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-code text-xs md:text-sm text-night-owl-comment space-y-1"
              >
                <motion.div
                  animate={{ opacity: progress >= 30 ? 1 : 0.3 }}
                  className="flex items-center justify-center gap-2"
                >
                  <span className="text-night-owl-green">{progress >= 30 ? '✓' : '○'}</span>
                  <span>Loading assets...</span>
                </motion.div>
                <motion.div
                  animate={{ opacity: progress >= 60 ? 1 : 0.3 }}
                  className="flex items-center justify-center gap-2"
                >
                  <span className="text-night-owl-green">{progress >= 60 ? '✓' : '○'}</span>
                  <span>Initializing systems...</span>
                </motion.div>
                <motion.div
                  animate={{ opacity: progress >= 90 ? 1 : 0.3 }}
                  className="flex items-center justify-center gap-2"
                >
                  <span className="text-night-owl-green">{progress >= 90 ? '✓' : '○'}</span>
                  <span>Ready to launch!</span>
                </motion.div>
              </motion.div>

              {/* Retro decorative elements */}
              <motion.div
                className="flex justify-center gap-4 text-night-owl-text-muted font-pixel text-[10px]"
                animate={{ opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span>▸ SYSTEM v1.0</span>
                <span>|</span>
                <span>MEM: OK</span>
                <span>|</span>
                <span>CPU: ██████</span>
              </motion.div>
            </div>

            {/* Corner decorations */}
            <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-night-owl-cyan/30" />
            <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-night-owl-cyan/30" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-night-owl-cyan/30" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-night-owl-cyan/30" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay - Game Pause Screen Style */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-night-owl-bg/95 backdrop-blur-sm flex items-center justify-center"
          >
            {/* Scanline effect */}
            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.3)_2px,rgba(0,0,0,0.3)_4px)]"></div>
            
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="brutal-border brutal-shadow bg-night-owl-bg-darker p-6 md:p-8 w-[90%] max-w-sm relative"
            >
              {/* Pause Header */}
              <div className="text-center mb-8">
                <motion.div
                  animate={{ opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="font-pixel text-2xl md:text-3xl text-night-owl-yellow mb-2"
                >
                  ⏸ PAUSED
                </motion.div>
                <div className="font-mono text-xs text-night-owl-comment">
                  // SELECT AN OPTION
                </div>
              </div>

              {/* Menu Items */}
              <div className="space-y-3">
                {navItems.map((section, index) => (
                  <motion.button
                    key={section}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleNavClick(section)}
                    whileHover={{ x: 10, backgroundColor: 'rgba(127, 219, 202, 0.1)' }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full text-left font-pixel text-sm md:text-base text-night-owl-text hover:text-night-owl-cyan transition-colors py-3 px-4 brutal-border bg-night-owl-bg flex items-center gap-3 group"
                  >
                    <span className="text-night-owl-cyan group-hover:animate-pulse">►</span>
                    <span className="uppercase">{section}</span>
                  </motion.button>
                ))}
              </div>

              {/* Resume Button */}
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={() => setMenuOpen(false)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-6 font-pixel text-sm md:text-base text-night-owl-bg bg-night-owl-cyan hover:bg-night-owl-green transition-colors py-3 px-4 brutal-border brutal-shadow"
              >
                ▶ RESUME
              </motion.button>

              {/* Close X */}
              <button
                onClick={() => setMenuOpen(false)}
                className="absolute top-3 right-3 font-pixel text-night-owl-red hover:text-night-owl-yellow text-xl"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen">
        {/* Desktop Navigation */}
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: loading ? -100 : 0 }}
          className="fixed top-4 left-1/2 -translate-x-1/2 z-40 hidden md:block"
        >
          <div className="brutal-border brutal-shadow bg-night-owl-bg/80 backdrop-blur-sm px-6 py-3 flex gap-4">
            {navItems.map((section) => (
              <motion.button
                key={section}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick(section)}
                className="font-pixel text-xs text-night-owl-text hover:text-night-owl-cyan transition-colors uppercase"
              >
                {section}
              </motion.button>
            ))}
          </div>
        </motion.nav>

        {/* Mobile Hamburger Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: loading ? 0 : 1 }}
          onClick={() => setMenuOpen(true)}
          className="fixed top-4 right-4 z-40 md:hidden brutal-border brutal-shadow bg-night-owl-bg/90 backdrop-blur-sm p-3"
        >
          <div className="space-y-1.5">
            <div className="w-6 h-0.5 bg-night-owl-cyan"></div>
            <div className="w-6 h-0.5 bg-night-owl-cyan"></div>
            <div className="w-6 h-0.5 bg-night-owl-cyan"></div>
          </div>
        </motion.button>

        {/* Main Content */}
        <Hero isLoading={loading} />
        <Services />
        <ProjectsShowcase />
        <SkillsSection />
        <Contact />

        {/* Floating Particles / Snow */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-night-owl-cyan/30 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: -10,
              }}
              animate={{
                y: window.innerHeight + 10,
                x: Math.random() * window.innerWidth,
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: 'linear',
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>
      </div>

      {/* Konami Code Hint */}
      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 font-pixel text-xs text-night-owl-cyan bg-night-owl-bg-darker brutal-border px-4 py-2"
          >
            <motion.span animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 0.5, repeat: Infinity }}>
              🎮 Keep going... {konamiIndex}/{KONAMI_CODE.length}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Secret Terminal Button (subtle) */}
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ 
          opacity: loading ? 0 : (showTerminalHint || atBottom ? 1 : 0.4), 
          x: loading ? 20 : 0,
          scale: showTerminalHint ? 1.05 : 1
        }}
        whileHover={{ opacity: 1, scale: 1.05, x: -5 }}
        transition={{ duration: 0.3 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setTerminalOpen(true)}
        className="fixed bottom-4 right-4 z-40 font-mono text-[10px] text-night-owl-cyan/70 hover:text-night-owl-bg hover:bg-night-owl-cyan border border-night-owl-cyan/30 hover:border-night-owl-cyan bg-night-owl-bg-darker/50 px-2 py-1.5 transition-all group backdrop-blur-sm"
        title="Open hacker terminal! (or try Konami Code: ↑↑↓↓←→←→BA)"
      >
        <span className="flex items-center gap-1.5">
          <span className="text-night-owl-green/70 group-hover:text-night-owl-bg">$</span>
          <span>terminal</span>
          <motion.span
            animate={{ opacity: [0.7, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            _
          </motion.span>
        </span>
      </motion.button>

      {/* Terminal Hint Dialog - shows after scroll */}
      <AnimatePresence>
        {showTerminalHint && !terminalOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="fixed bottom-16 right-4 z-40"
          >
            <motion.div 
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="bg-night-owl-bg-darker/90 backdrop-blur-sm border border-night-owl-cyan/30 px-3 py-2 rounded-sm shadow-lg cursor-pointer"
              onClick={() => {
                setTerminalOpen(true);
                setShowTerminalHint(false);
                setTerminalHintDismissed(true);
              }}
            >
              {/* Small arrow pointing down */}
              <div className="absolute -bottom-2 right-6 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[6px] border-t-night-owl-cyan/30" />
              
              <p className="font-mono text-[10px] text-night-owl-cyan/90 flex items-center gap-1.5">
                <span>🤫</span>
                <span className="italic">psst... there's a secret here</span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hacker Terminal Easter Egg */}
      <HackerTerminal 
        isOpen={terminalOpen} 
        onClose={() => setTerminalOpen(false)} 
      />

      {/* Custom Gaming Cursor */}
      <CustomCursor />

      {/* Break Site Mode - Gaming Destruction Sequence */}
      <BreakSiteMode />
    </>
  );
}

export default App;
