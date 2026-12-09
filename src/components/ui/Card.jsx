import { motion } from 'framer-motion';

export const Card = ({
    children,
    className = '',
    glowing = false,
    scanline = false,
    ...props
}) => {
    return (
        <motion.div
            whileHover={{ y: -8, rotate: -0.5 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className={`
        brutal-card p-6
        ${glowing ? 'ring-2 ring-night-owl-cyan' : ''}
        ${scanline ? 'scanline' : ''}
        ${className}
      `}
            {...props}
        >
            {children}
        </motion.div>
    );
};
