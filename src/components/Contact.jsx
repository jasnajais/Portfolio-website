import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { profileData } from '../data/profile';
import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaCoffee,
    FaGamepad,
    FaCode,
    FaHeart
} from 'react-icons/fa';

const iconMap = {
    github: FaGithub,
    linkedin: FaLinkedin,
    email: FaEnvelope,
    gdev: FaCode,
    coffee: FaCoffee,
    gamepad: FaGamepad
};

export const Contact = () => {
    const socialLinks = [
        {
            name: 'GitHub',
            icon: 'github',
            url: profileData.social.github,
            color: 'cyan',
            description: 'View my repos',
        },
        {
            name: 'LinkedIn',
            icon: 'linkedin',
            url: profileData.social.linkedin,
            color: 'blue',
            description: 'Connect with me',
        },
        {
            name: 'Email',
            icon: 'email',
            url: profileData.social.email,
            color: 'purple',
            description: 'jasnajaison456@gmail.com',
        },
        {
            name: 'Google Dev',
            icon: 'gdev',
            url: profileData.social.gdev,
            color: 'orange',
            description: 'Developer profile',
        },
    ];

    return (
        <section id="contact" className="min-h-screen py-16 md:py-20 px-4 md:px-6 flex items-center">
            <div className="container mx-auto max-w-5xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 md:mb-16"
                >
                    <div className="inline-block brutal-border brutal-shadow bg-night-owl-pink px-4 md:px-6 py-2 md:py-3 mb-4 md:mb-6">
                        <h2 className="text-2xl md:text-3xl lg:text-5xl text-white">
                            ► GAME OVER?
                        </h2>
                    </div>
                    <p className="text-base md:text-xl font-code text-night-owl-text mb-4">
            // Let's start a new level together!
                    </p>
                    <div className="font-pixel text-xs md:text-sm text-night-owl-cyan animate-blink">
                        ▼ Press [START] to connect ▼
                    </div>
                </motion.div>

                {/* Social Links Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12"
                >
                    {socialLinks.map((link, index) => (
                        <motion.a
                            key={link.name}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="block"
                        >
                            <Card className={`p-4 md:p-6 hover:bg-night-owl-${link.color}/10 cursor-pointer group`}>
                                <div className="flex items-center gap-3 md:gap-4">
                                    <div className="text-3xl md:text-5xl">
                                        {(() => {
                                            const Icon = iconMap[link.icon];
                                            return Icon ? <Icon className={`text-night-owl-${link.color}`} /> : link.icon;
                                        })()}
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className={`text-xl md:text-2xl font-pixel text-night-owl-${link.color} mb-1 group-hover:neon-glow transition-all`}>
                                            {link.name}
                                        </h3>
                                        <p className="text-xs md:text-sm font-code text-night-owl-text-muted">
                                            {link.description}
                                        </p>
                                    </div>
                                    <motion.div
                                        className="text-night-owl-cyan text-xl md:text-2xl"
                                        animate={{ x: [0, 5, 0] }}
                                        transition={{ duration: 1, repeat: Infinity }}
                                    >
                                        ▶
                                    </motion.div>
                                </div>
                            </Card>
                        </motion.a>
                    ))}
                </motion.div>

                {/* Easter Egg Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <div className="brutal-border brutal-shadow bg-night-owl-bg px-4 md:px-8 py-4 md:py-6 inline-block scanline">
                        <div className="font-pixel text-xs md:text-sm text-night-owl-yellow mb-3 md:mb-4 flex flex-wrap items-center justify-center gap-1 md:gap-2">

                            {(() => {
                                const craftedMessage = (
                                    <>
                                        <span>Crafted with code</span>
                                        <FaCode className="text-sm md:text-base flex-shrink-0" />
                                        <span>and passion</span>
                                        <FaHeart className="text-sm md:text-base flex-shrink-0" />
                                    </>
                                );
                                return craftedMessage;
                            })()}
                        </div>
                        <div className="font-pixel text-[10px] md:text-xs text-night-owl-cyan">
                            © {new Date().getFullYear()} {profileData.name.toUpperCase()} - ALL RIGHTS RESERVED
                        </div>
                    </div>
                </motion.div>

                {/* Final Message */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mt-8 md:mt-12"
                >
                    <div className="font-pixel text-xs md:text-sm text-night-owl-yellow animate-pulse-slow">
                        THANKS FOR PLAYING!
                    </div>
                    <motion.button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="mt-4 md:mt-6 font-pixel text-[10px] md:text-xs text-night-owl-cyan brutal-border brutal-shadow bg-night-owl-bg px-4 md:px-6 py-2 md:py-3 hover:bg-night-owl-cyan hover:text-night-owl-bg transition-colors"
                    >
                        ▲ RESTART
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};
