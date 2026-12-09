import { motion, useAnimation } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/Button';
import { profileData } from '../data/profile';
import { FaGithub, FaPlay } from 'react-icons/fa';

export const Hero = ({ isLoading }) => {
    const name = profileData.name.toUpperCase();
    const terminalText = "Software Engineer & AI Enthusiast — building scalable web apps & intelligent systems.";
    const [displayedLetters, setDisplayedLetters] = useState([]);
    const [showCursor, setShowCursor] = useState(true);
    const [isComplete, setIsComplete] = useState(false);
    const [glowOn, setGlowOn] = useState(false);
    const [glowSettled, setGlowSettled] = useState(false);
    const [terminalTyped, setTerminalTyped] = useState("");
    const [terminalComplete, setTerminalComplete] = useState(false);
    const indexRef = useRef(0);
    const intervalRef = useRef(null);
    const terminalIndexRef = useRef(0);

    // Boss Battle States
    const [bossHealth, setBossHealth] = useState(100);
    const [maxHealth] = useState(100);
    const [isHovered, setIsHovered] = useState(false);
    const [damageNumbers, setDamageNumbers] = useState([]);
    const [particles, setParticles] = useState([]);
    const [isVictory, setIsVictory] = useState(false);
    const [totalXP, setTotalXP] = useState(0);
    const [comboCount, setComboCount] = useState(0);
    const [lastHitTime, setLastHitTime] = useState(0);
    const avatarControls = useAnimation();
    const damageIdRef = useRef(0);

    useEffect(() => {
        // Only start animation after loading is complete
        if (isLoading) return;

        // Reset on start
        indexRef.current = 0;
        setDisplayedLetters([]);
        setIsComplete(false);
        setGlowOn(false);
        setGlowSettled(false);
        let letters = [];

        // Start the game-style letter animation after a delay
        const startDelay = setTimeout(() => {
            intervalRef.current = setInterval(() => {
                if (indexRef.current < name.length) {
                    letters = [...letters, name[indexRef.current]];
                    setDisplayedLetters([...letters]);
                    indexRef.current += 1;
                } else {
                    clearInterval(intervalRef.current);
                    setIsComplete(true);

                    // Tubelight flicker effect - balanced speed
                    setTimeout(() => setGlowOn(true), 80);
                    setTimeout(() => setGlowOn(false), 150);
                    setTimeout(() => setGlowOn(true), 220);
                    setTimeout(() => setGlowOn(false), 280);
                    setTimeout(() => setGlowOn(true), 380);
                    setTimeout(() => setGlowOn(false), 420);
                    setTimeout(() => {
                        setGlowOn(true);  // Finally stays ON
                        setGlowSettled(true);  // Now use subtle glow
                    }, 550);
                }
            }, 150); // Each letter appears every 150ms
        }, 500);

        return () => {
            clearTimeout(startDelay);
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isLoading]);

    // Blinking cursor effect
    useEffect(() => {
        const cursorInterval = setInterval(() => {
            setShowCursor(prev => !prev);
        }, 500);

        return () => clearInterval(cursorInterval);
    }, []);

    // Terminal typing effect - starts after name animation completes
    useEffect(() => {
        if (!isComplete || isLoading) return;

        terminalIndexRef.current = 0;
        setTerminalTyped("");
        setTerminalComplete(false);

        const startDelay = setTimeout(() => {
            const typeInterval = setInterval(() => {
                if (terminalIndexRef.current < terminalText.length) {
                    setTerminalTyped(terminalText.slice(0, terminalIndexRef.current + 1));
                    terminalIndexRef.current += 1;
                } else {
                    clearInterval(typeInterval);
                    setTerminalComplete(true);
                }
            }, 30); // Fast typing speed

            return () => clearInterval(typeInterval);
        }, 700); // Delay after name animation

        return () => clearTimeout(startDelay);
    }, [isComplete, isLoading]);

    // Boss Battle Mechanics
    const handleBossClick = async () => {
        if (isVictory) return;

        const now = Date.now();
        const timeSinceLastHit = now - lastHitTime;

        // Combo system - hits within 1 second count as combo
        let newCombo = timeSinceLastHit < 1000 ? comboCount + 1 : 1;
        setComboCount(newCombo);
        setLastHitTime(now);

        // Calculate damage (base 10-20, increased by combo)
        const baseDamage = Math.floor(Math.random() * 11) + 10;
        const comboDamage = Math.floor(baseDamage * (1 + (newCombo - 1) * 0.2));
        const damage = Math.min(comboDamage, bossHealth);

        // Update health
        const newHealth = Math.max(0, bossHealth - damage);
        setBossHealth(newHealth);

        // Screen shake effect
        avatarControls.start({
            x: [0, -10, 10, -10, 10, 0],
            y: [0, -5, 5, -5, 5, 0],
            rotate: [0, -2, 2, -2, 2, 0],
            transition: { duration: 0.4 }
        });

        // Spawn damage number
        const damageId = damageIdRef.current++;
        setDamageNumbers(prev => [...prev, {
            id: damageId,
            value: damage,
            x: Math.random() * 60 - 30,
            y: -20 - Math.random() * 20,
            isCombo: newCombo > 1
        }]);

        // Remove damage number after animation
        setTimeout(() => {
            setDamageNumbers(prev => prev.filter(d => d.id !== damageId));
        }, 1000);

        // Spawn particles
        const newParticles = Array.from({ length: 15 }, (_, i) => ({
            id: `${damageId}-${i}`,
            x: Math.random() * 100 - 50,
            y: Math.random() * 100 - 50,
            rotation: Math.random() * 360,
            scale: Math.random() * 0.5 + 0.5
        }));
        setParticles(prev => [...prev, ...newParticles]);

        // Remove particles after animation
        setTimeout(() => {
            setParticles(prev => prev.filter(p => !p.id.startsWith(`${damageId}-`)));
        }, 800);

        // Check for victory
        if (newHealth === 0) {
            setIsVictory(true);
            const xpGained = 100 + (newCombo * 10);
            setTotalXP(prev => prev + xpGained);

            // Respawn boss after 3 seconds
            setTimeout(() => {
                setBossHealth(100);
                setIsVictory(false);
                setComboCount(0);
            }, 3000);
        }
    };

    // Reset combo if no hit for 1 second
    useEffect(() => {
        if (comboCount > 0 && !isVictory) {
            const timeout = setTimeout(() => {
                setComboCount(0);
            }, 1000);
            return () => clearTimeout(timeout);
        }
    }, [lastHitTime, comboCount, isVictory]);

    // Auto-hide boss bar after 3 seconds of inactivity
    useEffect(() => {
        if (bossHealth < 100 && !isVictory) {
            const timeout = setTimeout(() => {
                setBossHealth(100);
            }, 3000);
            return () => clearTimeout(timeout);
        }
    }, [lastHitTime, bossHealth, isVictory]);

    // Letter animation variants
    const letterVariants = {
        hidden: {
            opacity: 0,
            y: -50,
            scale: 0,
            rotateX: -90
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            transition: {
                type: 'spring',
                stiffness: 300,
                damping: 15
            }
        }
    };

    return (
        <section className="min-h-screen relative flex items-center justify-center overflow-hidden pixel-box scanline pb-8 md:pb-16 lg:pb-8">
            {/* Animated background grid */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[length:100px_100px] md:bg-[length:30px_30px]" style={{
                    backgroundImage: `
            linear-gradient(rgba(127, 219, 202, 0.1) 2px, transparent 2px),
            linear-gradient(90deg, rgba(127, 219, 202, 0.1) 2px, transparent 2px)
          `
                }} />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10 pt-16 md:pt-12">
                <div className="max-w-5xl mx-auto text-center space-y-6 md:space-y-4 lg:space-y-8">
                    {/* Game Start Label */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={!isLoading ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
                        transition={{ duration: 0.6 }}
                        className="inline-block"
                    >
                        <span className="font-pixel text-xs text-night-owl-cyan brutal-border brutal-shadow bg-night-owl-bg-darker px-4 py-2 inline-block">
                            ► LEVEL 1 - PORTFOLIO SCREEN
                        </span>
                    </motion.div>

                    {/* Avatar with pixel effect */}
                    <motion.div
                        initial={{ scale: 0, rotate: -180, opacity: 0 }}
                        animate={!isLoading ? { scale: 1, rotate: 0, opacity: 1 } : { scale: 0, rotate: -180, opacity: 0 }}
                        transition={{
                            type: 'spring',
                            stiffness: 260,
                            damping: 20,
                            duration: 1,
                            delay: 0.2
                        }}
                        className="inline-block"
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        <motion.div
                            animate={avatarControls}
                            onClick={handleBossClick}
                            className="brutal-border brutal-shadow bg-night-owl-cyan p-1.5 md:p-2 inline-block cursor-pointer relative overflow-hidden select-none"
                            style={{
                                filter: isVictory ? 'brightness(1.5) saturate(1.5)' : 'none',
                                transition: 'filter 0.3s'
                            }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <img
                                src={profileData.avatar}
                                alt={`${profileData.name} - Software Engineer`}
                                className="w-24 h-24 md:w-32 md:h-32 object-cover pixel-corners pointer-events-none"
                                style={{
                                    imageRendering: 'pixelated',
                                    filter: bossHealth < 50 ? `hue-rotate(${(50 - bossHealth) * 3}deg)` : 'none'
                                }}
                            />

                            {/* Boss Health Bar - inside image at top */}
                            <motion.div
                                initial={{ opacity: 0, y: -5 }}
                                animate={{ opacity: (isHovered || bossHealth < 100) && !isVictory ? 1 : 0, y: (isHovered || bossHealth < 100) && !isVictory ? 0 : -5 }}
                                transition={{ duration: 0.3 }}
                                className="absolute top-1 left-1 right-1 z-30"
                            >
                                <div className="brutal-border brutal-shadow bg-night-owl-bg-darker/95 p-1">
                                    <div className="flex justify-between items-center mb-0.5">
                                        <span className="font-pixel text-[7px] sm:text-[8px] text-night-owl-red">BOSS: {profileData.shortName}</span>
                                        <span className="font-pixel text-[7px] sm:text-[8px] text-night-owl-cyan">{bossHealth}/{maxHealth}</span>
                                    </div>
                                    <div className="h-1.5 sm:h-2 bg-night-owl-bg brutal-border overflow-hidden">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-night-owl-red via-night-owl-yellow to-night-owl-green"
                                            initial={{ width: '100%' }}
                                            animate={{ width: `${(bossHealth / maxHealth) * 100}%` }}
                                            transition={{ duration: 0.3 }}
                                        />
                                    </div>
                                    {comboCount > 1 && !isVictory && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="mt-0.5 text-center"
                                        >
                                            <span className="font-pixel text-[7px] sm:text-[8px] text-night-owl-yellow">
                                                {comboCount}x COMBO!
                                            </span>
                                        </motion.div>
                                    )}
                                </div>
                            </motion.div>

                            {/* Hint Text - inside image at bottom */}
                            {isHovered && !isVictory && bossHealth === 100 && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="absolute bottom-1 left-1/2 transform -translate-x-1/2 z-30"
                                >
                                    <div className="brutal-border brutal-shadow bg-night-owl-bg-darker/95 px-2 py-0.5">
                                        <span className="font-pixel text-[7px] sm:text-[8px] text-night-owl-cyan whitespace-nowrap">
                                            ▶ CLICK TO ATTACK ◀
                                        </span>
                                    </div>
                                </motion.div>
                            )}

                            {/* Damage Numbers */}
                            {damageNumbers.map((dmg) => (
                                <motion.div
                                    key={dmg.id}
                                    initial={{ opacity: 1, x: dmg.x, y: dmg.y, scale: 0 }}
                                    animate={{
                                        opacity: 0,
                                        y: dmg.y - 50,
                                        scale: dmg.isCombo ? 1.5 : 1
                                    }}
                                    transition={{ duration: 1 }}
                                    className="absolute top-1/2 left-1/2 pointer-events-none z-30"
                                    style={{
                                        textShadow: '0 0 10px rgba(255, 0, 0, 0.8), 0 0 20px rgba(255, 0, 0, 0.6)'
                                    }}
                                >
                                    <span className={`font-pixel ${dmg.isCombo ? 'text-night-owl-yellow' : 'text-night-owl-red'} text-sm md:text-base font-bold`}>
                                        -{dmg.value}
                                    </span>
                                </motion.div>
                            ))}

                            {/* Particles */}
                            {particles.map((particle) => (
                                <motion.div
                                    key={particle.id}
                                    initial={{ opacity: 1, x: 0, y: 0, scale: particle.scale, rotate: 0 }}
                                    animate={{
                                        opacity: 0,
                                        x: particle.x,
                                        y: particle.y,
                                        rotate: particle.rotation
                                    }}
                                    transition={{ duration: 0.8 }}
                                    className="absolute top-1/2 left-1/2 w-2 h-2 bg-night-owl-cyan brutal-border pointer-events-none"
                                />
                            ))}

                            {/* Victory Effect */}
                            {isVictory && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="absolute inset-0 flex items-center justify-center bg-night-owl-bg/80 brutal-border"
                                >
                                    <div className="text-center">
                                        <div className="font-pixel text-night-owl-yellow text-base md:text-lg mb-1">
                                            VICTORY
                                        </div>
                                        <div className="font-pixel text-night-owl-green text-xs md:text-sm">
                                            +{100 + (comboCount * 10)} XP
                                        </div>
                                        <div className="font-pixel text-night-owl-cyan text-[9px] md:text-[10px] mt-0.5">
                                            Total: {totalXP} XP
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    </motion.div>

                    {/* Name with game-style loading animation */}
                    <div className="relative">
                        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-night-owl-cyan neon-glow mb-4 inline-flex flex-wrap justify-center"
                            data-text={name}>
                            {displayedLetters.map((letter, index) => (
                                <motion.span
                                    key={index}
                                    variants={letterVariants}
                                    initial="hidden"
                                    animate="visible"
                                    className="inline-block"
                                    style={{
                                        textShadow: glowOn
                                            ? (glowSettled
                                                ? '0 0 5px rgba(127, 219, 202, 0.5), 0 0 10px rgba(127, 219, 202, 0.3), 0 0 20px rgba(127, 219, 202, 0.2)'
                                                : '0 0 8px rgba(127, 219, 202, 0.7), 0 0 15px rgba(127, 219, 202, 0.5), 0 0 25px rgba(127, 219, 202, 0.3)')
                                            : 'none',
                                        transition: glowSettled ? 'text-shadow 0.3s ease-out' : 'text-shadow 0.02s ease-in-out'
                                    }}
                                >
                                    {letter === ' ' ? '\u00A0' : letter}
                                </motion.span>
                            ))}
                            {/* Blinking cursor */}
                            {!isComplete && (
                                <span
                                    className={`inline-block w-0.5 sm:w-1 md:w-2 h-8 sm:h-10 md:h-16 lg:h-20 bg-night-owl-cyan ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'}`}
                                    style={{ transition: 'opacity 0.1s' }}
                                />
                            )}
                        </h1>

                        {/* Completion effect */}
                        {isComplete && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                                className="absolute -top-8 left-1/2 transform -translate-x-1/2"
                            >

                            </motion.div>
                        )}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: isComplete ? 1 : 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="h-1 w-32 bg-night-owl-cyan mx-auto brutal-border brutal-shadow origin-center"
                        />
                    </div>

                    {/* Tagline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="text-base sm:text-lg md:text-xl lg:text-2xl text-night-owl-text font-code max-w-3xl mx-auto px-4"
                    >
                        <span className="text-night-owl-cyan">{'{'}</span>
                        {' '}{profileData.tagline}{' '}
                        <span className="text-night-owl-cyan">{'}'}</span>
                    </motion.p>

                    {/* Life tagline - Retro Console Style */}
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                        className="w-full max-w-xl mx-auto px-4"
                    >
                        <div className="brutal-border brutal-shadow bg-night-owl-bg-darker p-2 sm:p-3 relative overflow-hidden">
                            {/* Scanline effect overlay */}
                            <div className="absolute inset-0 pointer-events-none opacity-10 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.3)_2px,rgba(0,0,0,0.3)_4px)]"></div>

                            {/* Console header */}
                            <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-night-owl-cyan/40 relative">
                                <div className="flex items-center gap-2">
                                    <div className="flex gap-1">
                                        <span className="w-2 h-2 bg-night-owl-red rounded-full"></span>
                                        <span className="w-2 h-2 bg-night-owl-yellow rounded-full"></span>
                                        <span className="w-2 h-2 bg-night-owl-green rounded-full animate-pulse"></span>
                                    </div>
                                    <span className="font-mono text-[9px] text-night-owl-cyan tracking-wider">user - {profileData.shortName}</span>
                                </div>
                            </div>

                            {/* Console content - single line with typing effect */}
                            <div className="font-mono text-[10px] sm:text-[11px] text-night-owl-text/90 relative leading-relaxed">
                                <p className="flex items-start gap-1.5">
                                    <span className="text-night-owl-green">$</span>
                                    <span className="break-words">
                                        {terminalTyped}
                                        {!terminalComplete && (
                                            <span className="text-night-owl-cyan" style={{ opacity: showCursor ? 1 : 0 }}>_</span>
                                        )}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 1.2 }}
                        className="pt-4 md:pt-2 lg:pt-6 flex flex-col sm:flex-row gap-4 sm:gap-4 justify-center items-center px-4"
                    >
                        <Button
                            variant="primary"
                            size="lg"
                            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
                            className="w-full sm:w-auto"
                        >
                            <FaPlay className="inline mr-2" /> VIEW PROJECTS
                        </Button>
                        <Button
                            variant="secondary"
                            size="lg"
                            onClick={() => window.open(profileData.social.github, '_blank')}
                            className="w-full sm:w-auto"
                        >
                            <FaGithub className="inline mr-2" /> GITHUB
                        </Button>
                    </motion.div>

                    {/* Scroll indicator */}
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="pt-4 md:pt-4 lg:pt-8"
                    >
                        <div className="text-night-owl-cyan font-pixel text-[10px] sm:text-xs">
                            ▼ SCROLL TO CONTINUE ▼
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
