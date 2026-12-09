import { motion } from 'framer-motion';
import { ProgressBar } from './ui/ProgressBar';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { profileData } from '../data/profile';
import {
    FaGamepad,
    FaMobileAlt,
    FaTools,
    FaRocket
} from 'react-icons/fa';

const iconMap = {
    FaGamepad,
    FaMobileAlt,
    FaTools,
    FaRocket
};

export const SkillsSection = () => {
    const groupedSkills = profileData.skills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
            acc[skill.category] = [];
        }
        acc[skill.category].push(skill);
        return acc;
    }, {});

    const colorMap = ['cyan', 'purple', 'orange', 'green', 'yellow'];

    return (
        <section id="skills" className="min-h-screen py-16 md:py-20 px-4 md:px-6 bg-night-owl-bg-darker/30">
            <div className="container mx-auto max-w-7xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="mb-10 md:mb-16"
                >
                    <div className="inline-block brutal-border brutal-shadow bg-night-owl-green px-4 md:px-6 py-2 md:py-3 mb-3 md:mb-4">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl text-night-owl-bg">
                            ► SKILL TREE
                        </h2>
                    </div>
                    <p className="text-night-owl-text-muted font-code text-sm md:text-base ml-2">
            // My technology arsenal
                    </p>
                </motion.div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {Object.entries(groupedSkills).map(([category, skills], catIndex) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: catIndex * 0.1 }}
                        >
                            <Card className="p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <Badge variant="stat" className="text-xs">
                                        {category.toUpperCase()}
                                    </Badge>
                                    <div className="h-0.5 flex-grow bg-night-owl-text-muted/20" />
                                </div>

                                <div className="space-y-4">
                                    {skills.map((skill, index) => (
                                        <ProgressBar
                                            key={skill.name}
                                            label={skill.name}
                                            value={skill.level}
                                            color={colorMap[index % colorMap.length]}
                                        />
                                    ))}
                                </div>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Achievements */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-10 md:mt-16"
                >
                    <h3 className="text-xl md:text-2xl font-pixel text-night-owl-yellow mb-6 md:mb-8">
                        ★ ACHIEVEMENTS UNLOCKED
                    </h3>

                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                        {profileData.achievements.map((achievement, index) => {
                            const Icon = iconMap[achievement.icon];
                            return (
                                <motion.div
                                    key={achievement.title}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ scale: 1.05, rotate: 2 }}
                                >
                                    <Card className="p-6 text-center bg-night-owl-yellow/10 hover:bg-night-owl-yellow/20">
                                        <div className="text-4xl mb-3">
                                            {Icon && <Icon className="mx-auto text-night-owl-yellow" />}
                                        </div>
                                        <div className="font-pixel text-xs text-night-owl-yellow mb-2">
                                            {achievement.title.replace(/^Fa\w+\s/, '')}
                                        </div>
                                        <div className="text-xs font-code text-night-owl-text-muted">
                                            {achievement.description}
                                        </div>
                                    </Card>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
