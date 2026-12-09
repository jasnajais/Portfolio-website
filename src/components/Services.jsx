import { motion } from 'framer-motion';
import { Card } from './ui/Card';
import { profileData } from '../data/profile';
import {
    FaCode,
    FaMobileAlt,
    FaGlobe,
    FaGamepad,
    FaBox,
    FaCloud
} from 'react-icons/fa';

const iconMap = {
    FaCode,
    FaMobileAlt,
    FaGlobe,
    FaGamepad,
    FaBox,
    FaCloud
};

export const Services = () => {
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
        <section id="services" className="py-16 md:py-20 px-4 md:px-6 bg-night-owl-bg-darker/50">
            <div className="container mx-auto max-w-7xl">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.9 }}
                    className="mb-10 md:mb-16"
                >
                    <div className="inline-block brutal-border brutal-shadow bg-night-owl-blue px-4 md:px-6 py-2 md:py-3 mb-3 md:mb-4">
                        <h2 className="text-2xl md:text-3xl lg:text-4xl text-white">
                            ► WHAT I DO
                        </h2>
                    </div>
                    <p className="text-night-owl-text-muted font-code text-sm md:text-base ml-2">
                        // Services & Capabilities
                    </p>
                </motion.div>

                {/* Services Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {profileData.services.map((service, index) => {
                        const Icon = iconMap[service.icon];
                        return (
                            <motion.div
                                key={service.title}
                                variants={itemVariants}
                                className="h-full"
                            >
                                <Card className="h-full p-6 hover:bg-night-owl-blue/5 transition-colors group">
                                    <div className="flex items-start gap-4 mb-4">
                                        <div className="p-3 bg-night-owl-blue/10 rounded-none brutal-border border-night-owl-blue/30 group-hover:bg-night-owl-blue/20 transition-colors">
                                            {Icon && <Icon className="text-2xl text-night-owl-blue" />}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-pixel text-night-owl-text mb-1">
                                                {service.title}
                                            </h3>
                                        </div>
                                    </div>
                                    <p className="text-night-owl-text-muted font-code text-sm leading-relaxed">
                                        {service.description}
                                    </p>
                                </Card>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};
