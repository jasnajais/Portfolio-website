import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Check for touch device
  const isTouchDevice = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }, []);

  useEffect(() => {
    if (isTouchDevice) return;
    
    // Hide default cursor globally
    document.body.style.cursor = 'none';
    const style = document.createElement('style');
    style.id = 'custom-cursor-style';
    style.textContent = '* { cursor: none !important; }';
    document.head.appendChild(style);
    
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    
    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.closest('button') ||
        target.closest('a') ||
        target.onclick ||
        window.getComputedStyle(target).cursor === 'pointer';
      setIsPointer(isClickable);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.style.cursor = 'auto';
      const styleEl = document.getElementById('custom-cursor-style');
      if (styleEl) styleEl.remove();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isTouchDevice]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Arrow Cursor */}
      <motion.div
        className="absolute"
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          scale: isClicking ? 0.85 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 1000,
          damping: 50,
          mass: 0.1
        }}
      >
        {/* Main Arrow SVG */}
        <motion.svg
          width="24"
          height="28"
          viewBox="0 0 24 28"
          fill="none"
          animate={{
            filter: isPointer 
              ? 'drop-shadow(0 0 4px rgba(127, 219, 202, 0.5))' 
              : 'drop-shadow(0 0 2px rgba(127, 219, 202, 0.3))',
          }}
          style={{ marginLeft: -2, marginTop: -2 }}
        >
          {/* Arrow shape - pointer style */}
          <motion.path
            d="M2 2L2 22L7.5 17L12 26L15 24.5L10.5 16L18 16L2 2Z"
            animate={{
              fill: isPointer ? '#7fdbca' : '#7fdbca',
              stroke: isPointer ? '#0d1117' : '#0d1117',
            }}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Inner highlight for depth */}
          <motion.path
            d="M4 5L4 18L7.8 14.8L11.5 22L13 21.3L9.3 14.5L15 14.5L4 5Z"
            animate={{
              fill: isPointer ? '#a8f0e2' : '#5fb3a1',
              opacity: isPointer ? 0.6 : 0.4,
            }}
          />
        </motion.svg>

        {/* Pointer indicator - shows when hovering clickable */}
        {isPointer && (
          <motion.div
            className="absolute"
            style={{ top: 8, left: 20 }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
          >
            {/* Gaming-style rotating reticle */}
            <motion.svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              {/* Outer rotating brackets */}
              <motion.path
                d="M2 2 L6 2 L6 4 L4 4 L4 6 L2 6 Z"
                fill="#7fdbca"
              />
              <motion.path
                d="M18 2 L18 6 L16 6 L16 4 L14 4 L14 2 Z"
                fill="#7fdbca"
              />
              <motion.path
                d="M18 18 L14 18 L14 16 L16 16 L16 14 L18 14 Z"
                fill="#7fdbca"
              />
              <motion.path
                d="M2 18 L2 14 L4 14 L4 16 L6 16 L6 18 Z"
                fill="#7fdbca"
              />
            </motion.svg>
          </motion.div>
        )}
      </motion.div>

      {/* Click ripple effect */}
      {isClicking && (
        <motion.div
          className="absolute rounded-full border border-night-owl-cyan/60"
          initial={{ 
            width: 8, 
            height: 8, 
            x: mousePosition.x - 4, 
            y: mousePosition.y - 4,
            opacity: 0.8 
          }}
          animate={{ 
            width: 40, 
            height: 40, 
            x: mousePosition.x - 20, 
            y: mousePosition.y - 20,
            opacity: 0 
          }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      )}
    </div>
  );
}
