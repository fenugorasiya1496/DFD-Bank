import React from 'react';
import { motion } from 'framer-motion';

const Skeleton = ({ className, width, height, circle }) => {
    return (
        <div
            className={`relative overflow-hidden bg-gray-800/50 ${className}`}
            style={{
                width: width || '100%',
                height: height || '20px',
                borderRadius: circle ? '50%' : '8px'
            }}
        >
            <motion.div
                animate={{
                    x: ['-100%', '100%'],
                }}
                transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'linear',
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-700/20 to-transparent shadow-xl"
            />
        </div>
    );
};

export default Skeleton;
