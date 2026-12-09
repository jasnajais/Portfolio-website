import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

export const ProgressBar = ({
    label,
    value,
    maxValue = 100,
    color = 'cyan',
    showXP = true,
    className = '',
}) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (isInView) {
            const timer = setTimeout(() => {
                setDisplayValue(value);
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [isInView, value]);

    const colors = {
        cyan: 'bg-night-owl-cyan',
        purple: 'bg-night-owl-purple',
        orange: 'bg-night-owl-orange',
        green: 'bg-night-owl-green',
        yellow: 'bg-night-owl-yellow',
    };

    const percentage = (displayValue / maxValue) * 100;

    return (
        <div ref={ref} className={`space-y-2 ${className}`}>
            <div className="flex justify-between items-center">
                <span className="text-sm font-code text-night-owl-text">{label}</span>
                {showXP && (
                    <span className="text-xs font-pixel text-night-owl-cyan">
                        {displayValue} XP
                    </span>
                )}
            </div>
            <div className="h-4 bg-night-owl-bg brutal-border overflow-hidden pixel-box">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: isInView ? `${percentage}%` : 0 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className={`h-full ${colors[color]} relative`}
                >
                    <div className="absolute inset-0 opacity-30"
                        style={{
                            backgroundImage: `repeating-linear-gradient(
                90deg,
                transparent,
                transparent 2px,
                rgba(0,0,0,0.2) 2px,
                rgba(0,0,0,0.2) 4px
              )`
                        }}
                    />
                </motion.div>
            </div>
        </div>
    );
};
