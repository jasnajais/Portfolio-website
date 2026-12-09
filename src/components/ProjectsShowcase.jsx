import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { profileData } from '../data/profile';
import { fetchGitHubRepo } from '../utils/github';
import {
    LuStar,
    LuGitFork,
    LuFlame,
    LuGem,
    LuTerminal,
    LuShieldCheck,
    LuZap,
    LuSmartphone,
    LuExternalLink,
    LuGithub
} from 'react-icons/lu';

const badgeIcons = {
    'POPULAR': LuFlame,
    'PREMIUM': LuGem,
    'CLI TOOL': LuTerminal,
    'SECURITY': LuShieldCheck,
    'UTILITY': LuZap,
    'MOBILE': LuSmartphone
};

export const ProjectsShowcase = () => {
    const [projects, setProjects] = useState(profileData.featuredProjects);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLiveData = async () => {
            const updatedProjects = await Promise.all(
                profileData.featuredProjects.map(async (project) => {
                    const githubPrefix = `https://github.com/${profileData.github}/`;
                    if (project.url.startsWith(githubPrefix)) {
                        const repoName = project.url.slice(githubPrefix.length).split('/')[0];
                        const liveData = await fetchGitHubRepo(profileData.github, repoName);

                        if (liveData) {
                            return {
                                ...project,
                                stars: liveData.stars,
                                forks: liveData.forks,
                            };
                        }
                    }
                    return project;
                })
            );

            setProjects(updatedProjects);
            setLoading(false);
        };

        fetchLiveData();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <section id="projects" className="min-h-screen py-16 md:py-20 px-4 md:px-6">
            <div className="container mx-auto max-w-7xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="mb-10 md:mb-16"
                >
                    <div className="inline-block brutal-border brutal-shadow bg-night-owl-purple px-4 md:px-6 py-2 md:py-3 mb-3 md:mb-4">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl text-white">
                            ► FEATURED PROJECTS
                        </h2>
                    </div>
                    <p className="text-night-owl-text-muted font-code text-sm md:text-base ml-2">
            // Showcasing my best work
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {projects.map((project, index) => {
                        const BadgeIcon = badgeIcons[project.badge];

                        return (
                            <motion.div
                                key={project.name}
                                variants={itemVariants}
                                className="h-full"
                            >
                                <Card
                                    className="h-full flex flex-col p-6 hover:bg-night-owl-cyan/5 transition-colors"
                                    scanline={index === 0 || index === 1}
                                >
                                    {/* Project Header */}
                                    <div className="flex items-start justify-between mb-4">
                                        <h3 className="text-2xl font-pixel text-night-owl-cyan">
                                            {project.name}
                                        </h3>
                                        {(index === 0 || index === 1) && (
                                            <Badge variant="achievement" className="text-xs">
                                                <LuStar className="inline mr-1" /> TOP
                                            </Badge>
                                        )}
                                    </div>

                                    {/* Description */}
                                    <p className="text-night-owl-text font-code text-sm mb-4 flex-grow">
                                        {project.description}
                                    </p>

                                    {/* Language & Stats */}
                                    <div className="space-y-3 mb-4">
                                        <div className="flex items-center gap-3">
                                            <Badge variant="tech">
                                                {project.language}
                                            </Badge>
                                        </div>

                                        <div className="flex items-center gap-4 text-sm font-code">
                                            {project.badge && BadgeIcon ? (
                                                <Badge variant="achievement" className="text-xs animate-pulse flex items-center gap-1">
                                                    <BadgeIcon /> {project.badge}
                                                </Badge>
                                            ) : (
                                                <>
                                                    <span className="text-night-owl-yellow flex items-center gap-1">
                                                        <LuStar /> {loading ? '...' : project.stars}
                                                    </span>
                                                    <span className="text-night-owl-green flex items-center gap-1">
                                                        <LuGitFork /> {loading ? '...' : project.forks}
                                                    </span>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    {/* Topics */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.topics.slice(0, 3).map((topic) => (
                                            <span
                                                key={topic}
                                                className="text-xs font-code text-night-owl-text-muted border border-night-owl-text-muted/30 px-2 py-1"
                                            >
                                                #{topic}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Link */}
                                    <motion.a
                                        href={project.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ x: 5 }}
                                        className="text-night-owl-cyan font-code text-sm hover:text-night-owl-blue transition-colors inline-flex items-center gap-2"
                                    >
                                        <LuExternalLink /> VIEW PROJECT
                                    </motion.a>
                                </Card>
                            </motion.div>
                        )
                    })}
                </motion.div>

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <motion.a
                        href={`https://github.com/${profileData.github}?tab=repositories`}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-2 font-pixel text-sm brutal-border brutal-shadow bg-night-owl-orange text-white px-8 py-4 hover:bg-night-owl-yellow hover:text-night-owl-bg transition-colors"
                    >
                        <LuGithub className="text-lg" /> VIEW ALL REPOS ON GITHUB
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
};
