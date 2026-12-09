import { motion } from 'framer-motion';

export const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    onClick,
    ...props
}) => {
    const variants = {
        primary: 'bg-night-owl-cyan text-night-owl-bg hover:bg-night-owl-blue',
        secondary: 'bg-night-owl-purple text-white hover:bg-night-owl-pink',
        success: 'bg-night-owl-green text-night-owl-bg hover:bg-night-owl-yellow',
        danger: 'bg-night-owl-red text-white hover:bg-night-owl-orange',
    };

    const sizes = {
        sm: 'px-4 py-2 text-xs',
        md: 'px-6 py-3 text-sm',
        lg: 'px-8 py-4 text-base',
    };

    return (
        <motion.button
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ y: 0, scale: 0.98 }}
            className={`
        btn-brutal 
        ${variants[variant]} 
        ${sizes[size]}
        ${className}
      `}
            onClick={onClick}
            {...props}
        >
            {children}
        </motion.button>
    );
};
