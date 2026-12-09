import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ASCII Art for the terminal
const ASCII_LOGO = `
     ██╗ █████╗ ███████╗███╗   ██╗ █████╗ 
     ██║██╔══██╗██╔════╝████╗  ██║██╔══██╗
     ██║███████║███████╗██╔██╗ ██║███████║
██   ██║██╔══██║╚════██║██║╚██╗██║██╔══██║
╚█████╔╝██║  ██║███████║██║ ╚████║██║  ██║
 ╚════╝ ╚═╝  ╚═╝╚══════╝╚═╝  ╚═══╝╚═╝  ╚═╝
`;

const SKULL_ASCII = `
    ██████████████████    
  ██                    ██
██    ████        ████    ██
██    ████        ████    ██
██                        ██
██        ████████        ██
██      ██  ██  ██        ██
  ██      ██████        ██
    ██████████████████
`;

// Smaller ASCII logo for mobile
const ASCII_LOGO_MOBILE = `
   ██╗ ████╗ █████╗██╗  ██╗ ████╗
   ██║██╔═██╗██╔══╝███╗ ██║██╔═██╗
   ██║██████║█████╗██╔██╗█║██████║
██ ██║██╔═██║╚══██║██║╚███║██╔═██║
╚███╔╝██║ ██║█████║██║ ╚██║██║ ██║
 ╚══╝ ╚═╝ ╚═╝╚════╝╚═╝  ╚═╝╚═╝ ╚═╝
`;

const MATRIX_CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789';

// Helper to check if mobile
const checkIsMobile = () => typeof window !== 'undefined' && (window.innerWidth < 640 || 'ontouchstart' in window);

// Snake Game Component
function SnakeGame({ onExit, onScore }) {
  const canvasRef = useRef(null);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const gameStateRef = useRef({
    snake: [{ x: 10, y: 10 }],
    direction: { x: 1, y: 0 },
    food: { x: 15, y: 10 },
    nextDirection: { x: 1, y: 0 }
  });

  const GRID_SIZE = 20;
  const CELL_SIZE = 12;
  const GAME_SPEED = 120;

  // Detect mobile
  useEffect(() => {
    setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const resetGame = useCallback(() => {
    gameStateRef.current = {
      snake: [{ x: 10, y: 10 }],
      direction: { x: 1, y: 0 },
      food: { x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE) },
      nextDirection: { x: 1, y: 0 }
    };
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  }, []);

  // Direction change handler for touch controls
  const changeDirection = useCallback((newDir) => {
    const state = gameStateRef.current;
    if (gameOver || isPaused) return;

    switch (newDir) {
      case 'up':
        if (state.direction.y !== 1) state.nextDirection = { x: 0, y: -1 };
        break;
      case 'down':
        if (state.direction.y !== -1) state.nextDirection = { x: 0, y: 1 };
        break;
      case 'left':
        if (state.direction.x !== 1) state.nextDirection = { x: -1, y: 0 };
        break;
      case 'right':
        if (state.direction.x !== -1) state.nextDirection = { x: 1, y: 0 };
        break;
    }
  }, [gameOver, isPaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const drawGame = () => {
      const { snake, food } = gameStateRef.current;

      // Clear canvas
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw grid (subtle)
      ctx.strokeStyle = '#1a1a1a';
      ctx.lineWidth = 0.5;
      for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * CELL_SIZE, 0);
        ctx.lineTo(i * CELL_SIZE, GRID_SIZE * CELL_SIZE);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * CELL_SIZE);
        ctx.lineTo(GRID_SIZE * CELL_SIZE, i * CELL_SIZE);
        ctx.stroke();
      }

      // Draw food
      ctx.fillStyle = '#ef4444';
      ctx.shadowColor = '#ef4444';
      ctx.shadowBlur = 8;
      ctx.fillRect(food.x * CELL_SIZE + 1, food.y * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2);
      ctx.shadowBlur = 0;

      // Draw snake
      snake.forEach((segment, index) => {
        if (index === 0) {
          // Head
          ctx.fillStyle = '#7fdbca';
          ctx.shadowColor = '#7fdbca';
          ctx.shadowBlur = 6;
        } else {
          // Body
          ctx.fillStyle = '#5fb3a1';
          ctx.shadowBlur = 0;
        }
        ctx.fillRect(segment.x * CELL_SIZE + 1, segment.y * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2);
      });
      ctx.shadowBlur = 0;

      // Draw border
      ctx.strokeStyle = '#7fdbca';
      ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, canvas.width, canvas.height);
    };

    const moveSnake = () => {
      if (gameOver || isPaused) return;

      const state = gameStateRef.current;
      state.direction = state.nextDirection;

      const head = { ...state.snake[0] };
      head.x += state.direction.x;
      head.y += state.direction.y;

      // Wall collision (wrap around)
      if (head.x < 0) head.x = GRID_SIZE - 1;
      if (head.x >= GRID_SIZE) head.x = 0;
      if (head.y < 0) head.y = GRID_SIZE - 1;
      if (head.y >= GRID_SIZE) head.y = 0;

      // Self collision
      if (state.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        if (score > highScore) {
          setHighScore(score);
        }
        onScore(score);
        return;
      }

      state.snake.unshift(head);

      // Food collision
      if (head.x === state.food.x && head.y === state.food.y) {
        setScore(prev => prev + 10);
        // New food position
        let newFood;
        do {
          newFood = {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE)
          };
        } while (state.snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
        state.food = newFood;
      } else {
        state.snake.pop();
      }
    };

    const handleKeyDown = (e) => {
      const state = gameStateRef.current;

      if (e.key === 'Escape') {
        onExit();
        return;
      }

      if (e.key === ' ' || e.key === 'p') {
        e.preventDefault();
        setIsPaused(prev => !prev);
        return;
      }

      if (gameOver && e.key === 'Enter') {
        resetGame();
        return;
      }

      if (gameOver || isPaused) return;

      e.preventDefault();

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (state.direction.y !== 1) state.nextDirection = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (state.direction.y !== -1) state.nextDirection = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (state.direction.x !== 1) state.nextDirection = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (state.direction.x !== -1) state.nextDirection = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    const gameLoop = setInterval(() => {
      moveSnake();
      drawGame();
    }, GAME_SPEED);

    drawGame();

    return () => {
      clearInterval(gameLoop);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gameOver, isPaused, score, highScore, onExit, onScore, resetGame]);

  return (
    <div className="flex flex-col items-center gap-3 py-2">
      <div className="flex justify-between w-full max-w-[240px] font-mono text-xs">
        <span className="text-night-owl-cyan">SCORE: <span className="text-night-owl-yellow">{score}</span></span>
        <span className="text-night-owl-comment">HI: {highScore}</span>
      </div>

      <canvas
        ref={canvasRef}
        width={GRID_SIZE * CELL_SIZE}
        height={GRID_SIZE * CELL_SIZE}
        className="border border-night-owl-cyan/30"
      />

      {gameOver && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <p className="text-red-400 font-pixel text-sm mb-1">GAME OVER!</p>
          <p className="text-night-owl-comment text-xs">Press ENTER or tap RESTART</p>
          <button
            onClick={resetGame}
            className="mt-2 px-3 py-1 bg-night-owl-cyan/20 border border-night-owl-cyan/50 text-night-owl-cyan text-xs font-mono hover:bg-night-owl-cyan hover:text-night-owl-bg transition-colors"
          >
            RESTART
          </button>
        </motion.div>
      )}

      {isPaused && !gameOver && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="text-night-owl-yellow font-pixel text-sm"
        >
          PAUSED
        </motion.div>
      )}

      {/* Mobile Touch Controls */}
      {isMobile && !gameOver && (
        <div className="flex flex-col items-center gap-1 mt-2">
          {/* Up button */}
          <button
            onTouchStart={() => changeDirection('up')}
            onClick={() => changeDirection('up')}
            className="w-12 h-10 bg-night-owl-bg-darker border border-night-owl-cyan/40 text-night-owl-cyan text-lg font-bold active:bg-night-owl-cyan active:text-night-owl-bg transition-colors flex items-center justify-center"
          >
            ▲
          </button>

          {/* Middle row: Left, Pause, Right */}
          <div className="flex gap-1">
            <button
              onTouchStart={() => changeDirection('left')}
              onClick={() => changeDirection('left')}
              className="w-12 h-10 bg-night-owl-bg-darker border border-night-owl-cyan/40 text-night-owl-cyan text-lg font-bold active:bg-night-owl-cyan active:text-night-owl-bg transition-colors flex items-center justify-center"
            >
              ◀
            </button>
            <button
              onClick={() => setIsPaused(prev => !prev)}
              className="w-12 h-10 bg-night-owl-bg-darker border border-night-owl-yellow/40 text-night-owl-yellow text-xs font-mono active:bg-night-owl-yellow active:text-night-owl-bg transition-colors flex items-center justify-center"
            >
              {isPaused ? '▶' : '⏸'}
            </button>
            <button
              onTouchStart={() => changeDirection('right')}
              onClick={() => changeDirection('right')}
              className="w-12 h-10 bg-night-owl-bg-darker border border-night-owl-cyan/40 text-night-owl-cyan text-lg font-bold active:bg-night-owl-cyan active:text-night-owl-bg transition-colors flex items-center justify-center"
            >
              ▶
            </button>
          </div>

          {/* Down button */}
          <button
            onTouchStart={() => changeDirection('down')}
            onClick={() => changeDirection('down')}
            className="w-12 h-10 bg-night-owl-bg-darker border border-night-owl-cyan/40 text-night-owl-cyan text-lg font-bold active:bg-night-owl-cyan active:text-night-owl-bg transition-colors flex items-center justify-center"
          >
            ▼
          </button>
        </div>
      )}

      {/* Exit button for mobile */}
      {isMobile && (
        <button
          onClick={onExit}
          className="mt-2 px-3 py-1 bg-night-owl-red/20 border border-night-owl-red/50 text-night-owl-red text-xs font-mono hover:bg-night-owl-red hover:text-night-owl-bg transition-colors"
        >
          EXIT GAME
        </button>
      )}

      <div className="text-night-owl-comment text-[10px] font-mono text-center">
        {isMobile ? (
          <p>Use D-pad to move</p>
        ) : (
          <p>WASD or arrows to move | SPACE to pause | ESC to exit</p>
        )}
      </div>
    </div>
  );
}

const COMMANDS = {
  help: {
    description: 'Show available commands',
    execute: () => {
      const isMobile = checkIsMobile();
      if (isMobile) {
        return `
╔════════════════════════════╗
║    AVAILABLE COMMANDS      ║
╠════════════════════════════╣
║ help    - Help menu        ║
║ about   - About me         ║
║ skills  - Skill matrix     ║
║ snake   - Play Snake!      ║
║ hack    - Hack sequence    ║
║ matrix  - The matrix       ║
║ secret  - Secret message   ║
║ social  - Social links     ║
║ clear   - Clear terminal   ║
║ exit    - Close terminal   ║
║ ls      - List files       ║
║ cat     - Read a file      ║
║ whoami  - Current user     ║
║ neofetch- System info      ║
╚════════════════════════════╝
        `;
      }
      return `
╔══════════════════════════════════════════╗
║           AVAILABLE COMMANDS             ║
╠══════════════════════════════════════════╣
║  help     - Show this help menu          ║
║  about    - Learn about the developer    ║
║  skills   - Display skill matrix         ║
║  snake    - Play Snake game!             ║
║  hack     - Initiate hack sequence       ║
║  matrix   - Enter the matrix             ║
║  secret   - Find the secret message      ║
║  social   - Show social links            ║
║  clear    - Clear terminal               ║
║  exit     - Close terminal               ║
║  ls       - List files                   ║
║  cat      - Read a file                  ║
║  whoami   - Display current user         ║
║  neofetch - System information           ║
╚══════════════════════════════════════════╝
      `;
    }
  },
  snake: {
    description: 'Play Snake game',
    execute: () => 'SNAKE_GAME'
  },
  about: {
    description: 'About the developer',
    execute: () => {
      const isMobile = checkIsMobile();
      if (isMobile) {
        return `
${ASCII_LOGO_MOBILE}
╔════════════════════════════╗
║   DEVELOPER PROFILE v2.0   ║
╠════════════════════════════╣
║ Name: Jasna Jaison         ║
║ Role: Software Engineer    ║
║ Loc:  Kochi, Kerala        ║
║ Edu:  BCA (AI & ML)        ║
║ Code:    ██████████░░  90% ║
║ AI/ML:   █████████░░░  85% ║
╚════════════════════════════╝
        `;
      }
      return `
${ASCII_LOGO}
┌─────────────────────────────────────────┐
│  DEVELOPER PROFILE v2.0                 │
├─────────────────────────────────────────┤
│  Name: Jasna Jaison                     │
│  Role: Software Engineer                │
│  Focus: Web Apps & AI/ML Solutions      │
│  Location: Kochi, Kerala, India         │
│  Education: BCA (AI & ML Add-on)        │
│  Code Quality: ██████████░░ 90%         │
└─────────────────────────────────────────┘
      `;
    }
  },
  skills: {
    description: 'Display skills',
    execute: () => {
      const isMobile = checkIsMobile();
      if (isMobile) {
        return `
╔════════════════════════════╗
║     SKILL MATRIX v3.0      ║
╠════════════════════════════╣
║ Python  [█████████░]  90%  ║
║ JS      [█████████░]  90%  ║
║ React   [█████████░]  90%  ║
║ Node.js [████████░░]  85%  ║
║ Flask   [████████░░]  85%  ║
║ MongoDB [████████░░]  85%  ║
║ Flutter [████████░░]  80%  ║
║ AI/ML   [████████░░]  85%  ║
╚════════════════════════════╝
        `;
      }
      return `
╔═══════════════════════════════════════════╗
║            SKILL MATRIX v3.0              ║
╠═══════════════════════════════════════════╣
║  Python      [██████████████████░░]  90%  ║
║  JavaScript  [██████████████████░░]  90%  ║
║  React       [██████████████████░░]  90%  ║
║  Node.js     [█████████████████░░░]  85%  ║
║  Flask       [█████████████████░░░]  85%  ║
║  MongoDB     [█████████████████░░░]  85%  ║
║  Flutter     [████████████████░░░░]  80%  ║
║  AI / ML     [█████████████████░░░]  85%  ║
╚═══════════════════════════════════════════╝
      `;
    }
  },
  hack: {
    description: 'Initiate hack sequence',
    execute: () => 'HACK_SEQUENCE'
  },
  matrix: {
    description: 'Enter the matrix',
    execute: () => 'MATRIX_MODE'
  },
  secret: {
    description: 'Secret message',
    execute: () => {
      const isMobile = checkIsMobile();
      if (isMobile) {
        return `
    ██████████████    
  ██  ████  ████  ██
  ██              ██
  ██    ██████    ██
    ██████████████
    
╔════════════════════════════╗
║ 🔐 SECRET DECRYPTED 🔐    ║
╠════════════════════════════╣
║ "The cake is a lie,        ║
║  but the code is real.     ║
║  You found the Easter egg! ║
║                            ║
║  Secret: I debug with      ║
║  console.log and I'm       ║
║  not ashamed." 😄          ║
║                            ║
║ 🏆 TERMINAL HACKER         ║
║    +1000 XP                ║
╚════════════════════════════╝
        `;
      }
      return `
${SKULL_ASCII}
┌─────────────────────────────────────────┐
│  🔐 SECRET MESSAGE DECRYPTED 🔐        │
├─────────────────────────────────────────┤
│                                         │
│  "The cake is a lie, but the code is    │
│   real. You've found the Easter egg!    │
│   Here's a secret: I debug with         │
│   console.log and I'm not ashamed."     │
│                                         │
│  Achievement Unlocked: TERMINAL HACKER  │
│  +1000 XP                               │
└─────────────────────────────────────────┘
      `;
    }
  },
  social: {
    description: 'Social links',
    execute: () => {
      const isMobile = checkIsMobile();
      if (isMobile) {
        return `
╔══════════════════════════════╗
║      SOCIAL CONNECTIONS      ║
╠══════════════════════════════╣
║ GitHub    → jasnajais        ║
║ LinkedIn  → jasna-jaison     ║
║ Email     → jasnajaison456.. ║
║ GoogleDev → g.dev/jasna..    ║
╚══════════════════════════════╝
        `;
      }
      return `
┌────────────────────────────────────────────────────┐
│                SOCIAL CONNECTIONS                  │
├────────────────────────────────────────────────────┤
│  GitHub     → github.com/jasnajais                 │
│  LinkedIn   → linkedin.com/in/jasna-jaison-46a98b2aa │
│  Email      → jasnajaison456@gmail.com             │
│  GoogleDev  → g.dev/jasnajaison                    │
└────────────────────────────────────────────────────┘
      `;
    }
  },
  clear: {
    description: 'Clear terminal',
    execute: () => 'CLEAR'
  },
  clr: {
    description: 'Clear terminal (alias)',
    execute: () => 'CLEAR'
  },
  cls: {
    description: 'Clear terminal (alias)',
    execute: () => 'CLEAR'
  },
  exit: {
    description: 'Exit terminal',
    execute: () => 'EXIT'
  },
  ls: {
    description: 'List files',
    execute: () => `
drwxr-xr-x  projects/
drwxr-xr-x  secrets/
-rw-r--r--  readme.txt
-rw-r--r--  skills.json
-rw-r--r--  easter_egg.txt
-rw-------  password.txt (ENCRYPTED)
    `
  },
  cat: {
    description: 'Read file',
    execute: (args) => {
      const files = {
        'readme.txt': `
Welcome to my portfolio terminal!
Type 'help' for available commands.
Try to find all the Easter eggs! 🥚
        `,
        'easter_egg.txt': `
🎉 CONGRATULATIONS! 🎉
You found the Easter egg file!
You're a true hacker at heart.

Fun fact: This terminal was coded at 3AM
while listening to lo-fi beats.
        `,
        'skills.json': `
{
  "languages": ["Python", "JavaScript", "Java", "C", "PHP"],
  "frontend": ["React", "Bootstrap", "Flutter", "HTML5/CSS3"],
  "backend": ["Node.js", "Express", "Flask", "Socket.io"],
  "databases": ["MongoDB", "PostgreSQL", "MySQL"],
  "ai_ml": ["Machine Learning", "AI Integration", "Data Analysis"]
}
        `,
        'password.txt': `
ACCESS DENIED
Nice try! 😏
        `
      };
      const filename = args[0];
      if (!filename) return 'Usage: cat <filename>';
      return files[filename] || `cat: ${filename}: No such file or directory`;
    }
  },
  whoami: {
    description: 'Current user',
    execute: () => {
      const isMobile = checkIsMobile();
      if (isMobile) {
        return `
╔═════════════════════════════╗
║ User: guest@jasna-portfolio ║
║ Access: VISITOR             ║
║ Perms: READ, EXPLORE, HIRE  ║
╚═════════════════════════════╝
        `;
      }
      return `
┌─────────────────────────────────────────┐
│  User: guest@jasna-portfolio            │
│  Access Level: VISITOR                  │
│  Permissions: READ, EXPLORE, HIRE       │
└─────────────────────────────────────────┘
      `;
    }
  },
  neofetch: {
    description: 'System info',
    execute: () => {
      const isMobile = checkIsMobile();
      if (isMobile) {
        return `
  ⬛⬛⬛⬛⬛     guest@jasna
 ⬛⬜⬜⬜⬜⬛    ───────────
⬛⬜⬛⬛⬜⬜⬛   OS: Portfolio
⬛⬜⬜⬜⬜⬜⬛   Host: Web
 ⬛⬜⬜⬜⬜⬛    Shell: Term
  ⬛⬛⬛⬛⬛     Theme: Night
                CPU: Brain
████████████    Mem: AI/ML
        `;
      }
      return `
        ⬛⬛⬛⬛⬛⬛⬛         guest@jasna-portfolio
      ⬛⬜⬜⬜⬜⬜⬜⬜⬛       ─────────────────────
    ⬛⬜⬛⬛⬜⬜⬛⬛⬜⬛       OS: Portfolio OS v2.0
    ⬛⬜⬜⬜⬜⬜⬜⬜⬜⬛       Host: jasnajaison.me
    ⬛⬜⬜⬜⬜⬜⬜⬜⬜⬛       Kernel: React 18.x
      ⬛⬜⬜⬜⬜⬜⬜⬜⬛       Uptime: ∞
        ⬛⬛⬛⬛⬛⬛⬛         Shell: HackerTerminal
                              Resolution: Unlimited
    ██████████████████████    Theme: Night Owl
                              CPU: Full-Stack + AI
                              Memory: 16GB Coffee
      `;
    }
  },
  sudo: {
    description: 'Super user',
    execute: () => `
[sudo] password for guest: 
Sorry, user guest is not in the sudoers file.
This incident will be reported. 

Just kidding! 😄 But nice try.
    `
  }
};

export function HackerTerminal({ isOpen, onClose }) {
  const [history, setHistory] = useState([
    { type: 'system', content: '🔓 ACCESS GRANTED - Welcome to JASNA Terminal v2.0' },
    { type: 'system', content: 'Type "help" for available commands.' },
    { type: 'system', content: '─────────────────────────────────────────────' }
  ]);
  const [currentInput, setCurrentInput] = useState('');
  const [isHacking, setIsHacking] = useState(false);
  const [isMatrix, setIsMatrix] = useState(false);
  const [isPlayingSnake, setIsPlayingSnake] = useState(false);
  const [hackProgress, setHackProgress] = useState(0);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const terminalRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  // Focus input when terminal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Hack sequence animation
  useEffect(() => {
    if (isHacking) {
      const hackMessages = [
        'Initializing hack sequence...',
        'Bypassing firewall... [████░░░░░░] 40%',
        'Cracking encryption... [██████░░░░] 60%',
        'Accessing mainframe... [████████░░] 80%',
        'Downloading data... [██████████] 100%',
        '✓ HACK COMPLETE - Just kidding! 😄',
        'You\'re already in! Enjoy exploring.'
      ];

      let index = 0;
      const interval = setInterval(() => {
        if (index < hackMessages.length) {
          setHistory(prev => [...prev, { type: 'hack', content: hackMessages[index] }]);
          setHackProgress((index + 1) / hackMessages.length * 100);
          index++;
        } else {
          setIsHacking(false);
          setHackProgress(0);
          clearInterval(interval);
        }
      }, 800);

      return () => clearInterval(interval);
    }
  }, [isHacking]);

  const executeCommand = useCallback((cmd) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    const parts = trimmedCmd.split(' ');
    const command = parts[0];
    const args = parts.slice(1);

    // Add to command history
    if (trimmedCmd) {
      setCommandHistory(prev => [...prev, trimmedCmd]);
      setHistoryIndex(-1);
    }

    // Add user input to history
    setHistory(prev => [...prev, { type: 'input', content: `guest@jasna:~$ ${cmd}` }]);

    if (!command) return;

    if (COMMANDS[command]) {
      const result = COMMANDS[command].execute(args);

      if (result === 'CLEAR') {
        setHistory([
          { type: 'system', content: 'Terminal cleared.' },
          { type: 'system', content: '─────────────────────────────────────────────' }
        ]);
      } else if (result === 'EXIT') {
        onClose();
      } else if (result === 'HACK_SEQUENCE') {
        setIsHacking(true);
      } else if (result === 'SNAKE_GAME') {
        setIsPlayingSnake(true);
        setHistory(prev => [...prev, { type: 'system', content: 'Starting Snake Game... Use WASD or Arrow keys!' }]);
      } else if (result === 'MATRIX_MODE') {
        setIsMatrix(true);
        setTimeout(() => setIsMatrix(false), 5000);
        setHistory(prev => [...prev, { type: 'matrix', content: 'Entering the Matrix... (5 seconds)' }]);
      } else {
        setHistory(prev => [...prev, { type: 'output', content: result }]);
      }
    } else if (command === 'rm' && args.includes('-rf') && args.includes('/')) {
      setHistory(prev => [...prev, {
        type: 'error',
        content: '🚨 Nice try! You almost deleted the internet! 🚨\n(Just kidding, this is a sandboxed terminal)'
      }]);
    } else {
      setHistory(prev => [...prev, {
        type: 'error',
        content: `Command not found: ${command}. Type 'help' for available commands.`
      }]);
    }

    setCurrentInput('');
  }, [onClose]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(currentInput);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setCurrentInput(commandHistory[commandHistory.length - 1 - newIndex] || '');
      } else {
        setHistoryIndex(-1);
        setCurrentInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Auto-complete
      const matches = Object.keys(COMMANDS).filter(cmd => cmd.startsWith(currentInput));
      if (matches.length === 1) {
        setCurrentInput(matches[0]);
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          {/* Matrix rain effect */}
          {isMatrix && (
            <div className="fixed inset-0 overflow-hidden pointer-events-none z-[101]">
              {[...Array(50)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-green-500 font-mono text-sm"
                  style={{ left: `${i * 2}%` }}
                  initial={{ y: -100, opacity: 0 }}
                  animate={{
                    y: window.innerHeight + 100,
                    opacity: [0, 1, 1, 0]
                  }}
                  transition={{
                    duration: 2 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2
                  }}
                >
                  {[...Array(20)].map((_, j) => (
                    <div key={j}>
                      {MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)]}
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>
          )}

          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="w-full max-w-3xl h-[80vh] md:h-[70vh] bg-[#0a0a0a] brutal-border rounded-none overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-night-owl-bg-darker border-b-2 border-black">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <button
                    onClick={onClose}
                    className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors"
                  />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="font-mono text-xs text-night-owl-text-muted ml-2">
                  jasna@portfolio:~
                </span>
              </div>
              <div className="flex items-center gap-2">
                {isHacking && (
                  <motion.div
                    className="text-xs font-mono text-green-400"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  >
                    HACKING... {Math.round(hackProgress)}%
                  </motion.div>
                )}
                <span className="font-pixel text-[10px] text-night-owl-cyan">
                  TERMINAL v2.0
                </span>
              </div>
            </div>

            {/* Terminal Body */}
            <div
              ref={terminalRef}
              className="flex-1 overflow-y-auto p-4 font-mono text-sm space-y-1 bg-[#0a0a0a]"
              onClick={() => !isPlayingSnake && inputRef.current?.focus()}
            >
              {/* CRT Scanline effect */}
              <div className="fixed inset-0 pointer-events-none opacity-5 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.1)_2px,rgba(255,255,255,0.1)_4px)] z-10" />

              {history.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`whitespace-pre-wrap ${item.type === 'input' ? 'text-night-owl-cyan' :
                    item.type === 'output' ? 'text-night-owl-text' :
                      item.type === 'error' ? 'text-red-400' :
                        item.type === 'hack' ? 'text-green-400' :
                          item.type === 'matrix' ? 'text-green-500' :
                            'text-night-owl-yellow'
                    }`}
                >
                  {item.content}
                </motion.div>
              ))}

              {/* Snake Game */}
              {isPlayingSnake && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="my-4"
                >
                  <SnakeGame
                    onExit={() => {
                      setIsPlayingSnake(false);
                      setHistory(prev => [...prev, { type: 'system', content: 'Snake game closed. Thanks for playing!' }]);
                    }}
                    onScore={(score) => {
                      if (score > 0) {
                        setHistory(prev => [...prev, { type: 'output', content: `Final Score: ${score} points!` }]);
                      }
                    }}
                  />
                </motion.div>
              )}

              {/* Input Line */}
              {!isPlayingSnake && (
                <div className="flex items-center text-night-owl-cyan">
                  <span>guest@jasna:~$&nbsp;</span>
                  <div className="flex-1 relative">
                    <input
                      ref={inputRef}
                      type="text"
                      value={currentInput}
                      onChange={(e) => setCurrentInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      className="w-full bg-transparent outline-none text-night-owl-text caret-transparent"
                      autoFocus
                      spellCheck={false}
                      autoComplete="off"
                    />
                    <motion.span
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="text-night-owl-cyan absolute pointer-events-none"
                      style={{ left: `${currentInput.length}ch` }}
                    >
                      █
                    </motion.span>
                  </div>
                </div>
              )}
            </div>

            {/* Terminal Footer */}
            <div className="px-4 py-2 bg-night-owl-bg-darker border-t-2 border-black flex justify-between items-center">
              <span className="font-mono text-[10px] text-night-owl-text-muted">
                Press ESC to close | TAB for autocomplete | ↑↓ for history
              </span>
              <span className="font-mono text-[10px] text-green-400">
                ● CONNECTED
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
