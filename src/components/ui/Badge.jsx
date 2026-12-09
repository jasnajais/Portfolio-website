import { motion } from 'framer-motion';

export const Badge = ({
    children,
    variant = 'default',
    className = '',
    ...props
}) => {
    const variants = {
        default: 'bg-night-owl-cyan text-night-owl-bg',
        tech: 'bg-night-owl-purple text-white',
        stat: 'bg-night-owl-orange text-white',
        achievement: 'bg-night-owl-yellow text-night-owl-bg',
    };

    return (
        <motion.span
            whileHover={{ scale: 1.1, rotate: 2 }}
            className={`
        inline-block px-3 py-1 text-xs font-pixel uppercase
        brutal-border brutal-shadow
        ${variants[variant]}
        ${className}
      `}
            {...props}
        >
            {children}
        </motion.span>
    );
};
