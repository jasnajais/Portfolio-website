import { useState, useRef, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { FaMusic, FaVolumeMute } from 'react-icons/fa';

const SEGMENT_START = 2 * 60 + 46; // 2:46 -> 166s
const SEGMENT_END = 3 * 60 + 23; // 3:23 -> 203s

/**
 * Floating retro pixel-style background music toggle in the bottom-right corner.
 * Loops /music.mp3 from 2:46 to 3:23 until toggled off.
 */
export function MusicToggle({ isLoading }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [missingAudio, setMissingAudio] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
    }
  }, []);

  useEffect(() => {
    if (!missingAudio) return;
    const timer = setTimeout(() => setMissingAudio(false), 3500);
    return () => clearTimeout(timer);
  }, [missingAudio]);

  const ensureInSegment = (audio) => {
    if (audio.currentTime < SEGMENT_START || audio.currentTime >= SEGMENT_END) {
      audio.currentTime = SEGMENT_START;
    }
  };

  const handleLoadedMetadata = () => {
    const audio = audioRef.current;
    if (audio) {
      ensureInSegment(audio);
    }
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (audio && audio.currentTime >= SEGMENT_END) {
      audio.currentTime = SEGMENT_START;
    }
  };

  const handleEnded = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = SEGMENT_START;
    try {
      await audio.play();
    } catch {
      setIsPlaying(false);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      return;
    }

    setMissingAudio(false);
    try {
      if (audio.readyState >= 1) {
        ensureInSegment(audio);
      }
      await audio.play();
      ensureInSegment(audio);
    } catch {
      setIsPlaying(false);
      setMissingAudio(true);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music.mp3"
        preload="auto"
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onPlay={() => {
          setIsPlaying(true);
          setMissingAudio(false);
        }}
        onPause={() => setIsPlaying(false)}
      />

      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
        <AnimatePresence>
          {missingAudio && (
            <Motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="brutal-border bg-night-owl-bg-darker/95 px-3 py-1.5 font-mono text-[10px] text-night-owl-yellow whitespace-nowrap backdrop-blur-sm"
            >
              Add <span className="text-night-owl-cyan">public/music.mp3</span> to play audio
            </Motion.div>
          )}
        </AnimatePresence>

        <Motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 20 : 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          aria-pressed={isPlaying}
          title={isPlaying ? 'Pause music' : 'Play music'}
          className={`brutal-border brutal-shadow px-3 py-2 flex items-center gap-2 backdrop-blur-sm transition-colors ${
            isPlaying
              ? 'bg-night-owl-cyan text-night-owl-bg'
              : 'bg-night-owl-bg-darker/90 text-night-owl-text hover:text-night-owl-cyan'
          }`}
        >
          {isPlaying ? (
            <FaMusic className="text-xs animate-pulse" />
          ) : (
            <FaVolumeMute className="text-xs text-night-owl-text-muted" />
          )}

          <span className="font-pixel text-[10px] uppercase">
            {isPlaying ? 'ON' : 'OFF'}
          </span>

          {isPlaying && (
            <span className="flex items-end gap-0.5 h-3" aria-hidden="true">
              {[0, 1, 2].map((bar) => (
                <Motion.span
                  key={bar}
                  className="w-0.5 bg-night-owl-bg"
                  animate={{ height: ['30%', '100%', '40%'] }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    delay: bar * 0.15,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </span>
          )}
        </Motion.button>
      </div>
    </>
  );
}
